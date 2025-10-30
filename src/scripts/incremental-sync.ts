// scripts/incremental-sync.ts
import { adminClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';

async function syncRecentProducts() {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    
    const params = new URLSearchParams({
      limit: '250',
      updated_at_min: twentyFourHoursAgo,
      fields: 'id,title,body_html,handle,product_type,vendor,tags,status,created_at,updated_at,published_at,images,options,published_scope'
    });

    const response = await fetch(
      `https://${process.env.SHOPIFY_STORE_URL}/admin/api/2024-01/products.json?${params}`,
      {
        headers: {
          'X-Shopify-Access-Token': process.env.SHOPIFY_ACCESS_TOKEN!,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status}`);
    }

    const data = await response.json();
    const products = data.products;

    if (products.length === 0) {
      console.log('No products updated in the last 24 hours');
      return;
    }

    const index = adminClient.index(PRODUCTS_INDEX);
    const meiliProducts = products.map(normalizeProductData);

    const result = await index.addDocuments(meiliProducts);
    
    if (result.taskUid) {
      await adminClient.waitForTask(result.taskUid);
    }

    console.log(`✅ Synced ${products.length} updated products to MeiliSearch`);
    
  } catch (error) {
    console.error('Incremental sync failed:', error);
    throw error;
  }
}

// Use the same normalize function from above
function normalizeProductData(shopifyProduct: any) {
  return {
    id: String(shopifyProduct.id),
    admin_graphql_api_id: `gid://shopify/Product/${shopifyProduct.id}`,
    title: shopifyProduct.title,
    body_html: shopifyProduct.body_html,
    handle: shopifyProduct.handle,
    product_type: shopifyProduct.product_type,
    vendor: shopifyProduct.vendor,
    tags: shopifyProduct.tags ? shopifyProduct.tags.split(',').map((tag: string) => tag.trim()) : [],
    status: shopifyProduct.status,
    created_at: shopifyProduct.created_at,
    updated_at: shopifyProduct.updated_at,
    published_at: shopifyProduct.published_at,
    images: (shopifyProduct.images || []).map((img: any) => ({
      id: String(img.id),
      alt: img.alt,
      position: img.position,
      product_id: String(img.product_id),
      src: img.src,
      width: img.width,
      height: img.height,
      created_at: img.created_at,
      updated_at: img.updated_at
    })),
    options: (shopifyProduct.options || []).map((opt: any) => ({
      id: String(opt.id),
      product_id: String(opt.product_id),
      name: opt.name,
      position: opt.position,
      values: opt.values || []
    })),
    published_scope: shopifyProduct.published_scope
  };
}