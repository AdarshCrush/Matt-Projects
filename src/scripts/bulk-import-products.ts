// scripts/bulk-import-products.ts
import { adminClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';
import { setupProductsIndex } from '@/lib/meilisearch/indexes';

async function fetchAllShopifyProducts() {
  const products = [];
  let sinceId = 0;
  let hasMore = true;

  while (hasMore) {
    const params = new URLSearchParams({
      limit: '250',
      since_id: sinceId.toString(),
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
    const batchProducts = data.products;

    if (batchProducts.length === 0) {
      hasMore = false;
    } else {
      products.push(...batchProducts);
      sinceId = Math.max(...batchProducts.map((p: any) => p.id));
      console.log(`Fetched ${batchProducts.length} products...`);
      
      // Rate limiting - be nice to Shopify API
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return products;
}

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

async function bulkImportProducts() {
  try {
    console.log('🚀 Starting bulk import from Shopify...');
    
    // Ensure index exists
    await setupProductsIndex();
    
    // Fetch all products from Shopify
    console.log('📥 Fetching products from Shopify...');
    const shopifyProducts = await fetchAllShopifyProducts();
    console.log(`✅ Fetched ${shopifyProducts.length} products from Shopify`);
    
    // Normalize data for MeiliSearch
    const meiliProducts = shopifyProducts.map(normalizeProductData);
    
    // Import to MeiliSearch in batches
    const index = adminClient.index(PRODUCTS_INDEX);
    const batchSize = 100;
    
    for (let i = 0; i < meiliProducts.length; i += batchSize) {
      const batch = meiliProducts.slice(i, i + batchSize);
      console.log(`📤 Importing batch ${Math.floor(i/batchSize) + 1}...`);
      
      const result = await index.addDocuments(batch);
      
      if (result.taskUid) {
        await adminClient.waitForTask(result.taskUid);
      }
      
      console.log(`✅ Batch ${Math.floor(i/batchSize) + 1} imported successfully`);
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log(`🎉 Successfully imported ${meiliProducts.length} products to MeiliSearch!`);
    
  } catch (error) {
    console.error('❌ Bulk import failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  bulkImportProducts();
}

export { bulkImportProducts };  