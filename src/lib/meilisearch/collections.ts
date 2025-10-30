// lib/meilisearch/collections.ts
import { searchClient, PRODUCTS_INDEX } from './client';

export async function getProductsByCollection(collectionName: string) {
  try {
    const index = searchClient.index(PRODUCTS_INDEX);
    
    // Search for products with collection name in tags
    const results = await index.search('', {
      filter: `tags CONTAINS "${collectionName}"`,
      limit: 100,
      attributesToRetrieve: [
        'id',
        'title',
        'handle',
        'vendor',
        'product_type',
        'status',
        'tags',
        'images',
        'body_html'
      ]
    });

    return results.hits;
  } catch (error) {
    console.error('Error fetching products by collection:', error);
    return [];
  }
}