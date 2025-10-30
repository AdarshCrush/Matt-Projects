// app/api/webhooks/shopify/route.ts
import { NextResponse } from 'next/server';
import { searchClient } from '@/lib/meilisearch/client'; // ✅ Import from client
import { COLLECTIONS_INDEX, PRODUCTS_INDEX } from '@/lib/meilisearch/indexes'; // Index names only

// Verify Shopify webhook
function verifyWebhook(request: Request, rawBody: string): boolean {
  // Implement Shopify webhook verification
  // This is a simplified version - you need proper verification
  return true;
}

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    
    // Verify webhook (you need to implement proper verification)
    if (!verifyWebhook(request, rawBody)) {
      return new Response('Unauthorized', { status: 401 });
    }

    const body = JSON.parse(rawBody);
    const topic = request.headers.get('x-shopify-topic');
    
    console.log(`🔄 Webhook received: ${topic}`);

    switch (topic) {
      case 'collections/create':
      case 'collections/update':
        await handleCollectionSync(body);
        break;
      
      case 'collections/delete':
        await handleCollectionDelete(body);
        break;
      
      case 'products/create':
      case 'products/update':
        await handleProductSync(body);
        break;
      
      case 'products/delete':
        await handleProductDelete(body);
        break;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}

async function handleCollectionSync(collectionData: any) {
  const collection = {
    id: collectionData.id.toString(),
    handle: collectionData.handle,
    title: collectionData.title,
    body_html: collectionData.body_html,
    updated_at: collectionData.updated_at,
    published_at: collectionData.published_at,
    sort_order: collectionData.sort_order,
    template_suffix: collectionData.template_suffix || '',
    published_scope: collectionData.published_scope,
    admin_graphql_api_id: collectionData.admin_graphql_api_id,
    image: collectionData.image?.src || null
  };

  await searchClient.index(COLLECTIONS_INDEX).addDocuments([collection]);
  console.log(`✅ Webhook: Synced collection ${collection.title}`);
}

async function handleCollectionDelete(collectionData: any) {
  await searchClient.index(COLLECTIONS_INDEX).deleteDocument(collectionData.id.toString());
  console.log(`🗑️ Webhook: Deleted collection ${collectionData.id}`);
}

async function handleProductSync(productData: any) {
  const product = {
    id: productData.id.toString(),
    title: productData.title,
    handle: productData.handle,
    body_html: productData.body_html,
    vendor: productData.vendor,
    product_type: productData.product_type,
    status: productData.status,
    tags: productData.tags ? productData.tags.split(', ').filter((tag: string) => tag) : [],
    images: productData.images?.map((img: any) => ({
      src: img.src,
      alt: img.alt || '',
      width: img.width,
      height: img.height
    })) || [],
    variants: productData.variants?.map((variant: any) => ({
      id: variant.id.toString(),
      title: variant.title,
      price: variant.price,
      compare_at_price: variant.compare_at_price,
      sku: variant.sku || '',
      inventory_quantity: variant.inventory_quantity || 0,
      requires_shipping: variant.requires_shipping
    })) || [],
    collection_ids: productData.collections?.map((c: any) => c.id.toString()) || [],
    collection_handles: productData.collections?.map((c: any) => c.handle) || [],
    collection_titles: productData.collections?.map((c: any) => c.title) || [],
    created_at: productData.created_at,
    updated_at: productData.updated_at,
    published_at: productData.published_at
  };

  await searchClient.index(PRODUCTS_INDEX).addDocuments([product]);
  console.log(`✅ Webhook: Synced product ${product.title}`);
}

async function handleProductDelete(productData: any) {
  await searchClient.index(PRODUCTS_INDEX).deleteDocument(productData.id.toString());
  console.log(`🗑️ Webhook: Deleted product ${productData.id}`);
}