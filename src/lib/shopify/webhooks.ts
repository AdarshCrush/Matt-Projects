import { adminClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';

export interface ShopifyProduct {
  id: number;
  title: string;
  body_html: string;
  handle: string;
  product_type: string;
  vendor: string;
  tags: string;
  status: 'active' | 'draft' | 'archived';
  created_at: string;
  updated_at: string;
  published_at: string;
  images: Array<{
    id: number;
    alt: string | null;
    position: number;
    product_id: number;
    src: string;
    width: number;
    height: number;
    created_at: string;
    updated_at: string;
  }>;
  options: Array<{
    id: number;
    product_id: number;
    name: string;
    position: number;
    values: string[];
  }>;
  published_scope: 'global' | 'web' | 'point_of_sale';
  admin_graphql_api_id: string;
}

function normalizeProductData(shopifyProduct: ShopifyProduct) {
  return {
    id: String(shopifyProduct.id),
    admin_graphql_api_id: shopifyProduct.admin_graphql_api_id,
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

export async function handleProductCreate(webhookPayload: any) {
  try {
    const product = normalizeProductData(webhookPayload);
    const index = adminClient.index(PRODUCTS_INDEX);
    
    await index.addDocuments([product]);
    console.log('✅ Product created in MeiliSearch:', product.title);
    
    return { success: true, product: product.title };
  } catch (error) {
    console.error('❌ Failed to create product in MeiliSearch:', error);
    throw error;
  }
}

export async function handleProductUpdate(webhookPayload: any) {
  try {
    const product = normalizeProductData(webhookPayload);
    const index = adminClient.index(PRODUCTS_INDEX);
    
    await index.addDocuments([product]);
    console.log('✅ Product updated in MeiliSearch:', product.title);
    
    return { success: true, product: product.title };
  } catch (error) {
    console.error('❌ Failed to update product in MeiliSearch:', error);
    throw error;
  }
}

export async function handleProductDelete(webhookPayload: any) {
  try {
    const productId = String(webhookPayload.id);
    const index = adminClient.index(PRODUCTS_INDEX);
    
    await index.deleteDocument(productId);
    console.log('🗑️ Product deleted from MeiliSearch:', productId);
    
    return { success: true, productId };
  } catch (error) {
    console.error('❌ Failed to delete product from MeiliSearch:', error);
    throw error;
  }
}

export async function handleProductWebhook(webhookPayload: any, topic: string) {
  try {
    console.log(`🔄 Processing Shopify webhook: ${topic}`);
    
    switch (topic) {
      case 'products/create':
        return await handleProductCreate(webhookPayload);
      
      case 'products/update':
        return await handleProductUpdate(webhookPayload);
      
      case 'products/delete':
        return await handleProductDelete(webhookPayload);
      
      default:
        console.log('⚠️ Unhandled webhook topic:', topic);
        return { success: false, error: 'Unhandled webhook topic' };
    }
  } catch (error) {
    console.error('❌ Webhook processing failed:', error);
    throw error;
  }
}