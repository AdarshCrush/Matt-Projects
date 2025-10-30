// lib/meilisearch/client.ts
import { MeiliSearch } from 'meilisearch';

const host = process.env.NEXT_PUBLIC_MEILISEARCH_HOST;
if (!host) throw new Error('MeiliSearch host is not defined.');

// 🟢 Admin Client (Server-side only)
export const adminClient = new MeiliSearch({
  host,
  apiKey: process.env.MEILISEARCH_MASTER_KEY,
});

// 🟢 Public Search Client (Frontend)
export const searchClient = new MeiliSearch({
  host,
  apiKey: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
});

// Constant index name
export const PRODUCTS_INDEX = 'products';
 

export const COLLECTIONS_INDEX = 'collections';
// Constant index name
export const TOPICS_INDEX = 'topics';


// Health check
export async function checkMeiliSearchHealth() {
  try {
    const health = await adminClient.health();
    return health.status === 'available';
  } catch (error) {
    console.error('❌ MeiliSearch health check failed:', error);
    return false;
  }
}


 
 
 