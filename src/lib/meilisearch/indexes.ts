// lib/meilisearch/indexes.ts
import { adminClient, searchClient } from './client';

export const PRODUCTS_INDEX = 'products';
export const COLLECTIONS_INDEX = 'collections';

export interface Product {
  id: string;
  admin_graphql_api_id: string;
  title: string;
  body_html: string;
  handle: string;
  product_type: string;
  vendor: string;
  tags: string[];
  status: 'active' | 'draft' | 'archived';
  created_at: string;
  updated_at: string;
  published_at: string;
  images: ProductImage[];
  options: ProductOption[];
  published_scope: 'global' | 'web' | 'point_of_sale';
  collection_ids?: string[];
  collection_handles?: string[];
  collection_titles?: string[];
}

export interface ProductImage {
  id: string;
  alt: string | null;
  position: number;
  product_id: string;
  src: string;
  width: number;
  height: number;
  created_at: string;
  updated_at: string;
}

export interface ProductOption {
  id: string;
  product_id: string;
  name: string;
  position: number;
  values: string[];
}

export interface Collection {
  id: string;
  admin_graphql_api_id: string;
  handle: string;
  title: string;
  body_html: string;
  updated_at: string;
  published_at: string;
  sort_order: string;
  template_suffix: string;
  published_scope: 'global' | 'web';
  image?: {
    src: string;
    alt?: string;
  };
}

// Product Index Settings
const PRODUCT_SETTINGS = {
  searchableAttributes: [
    'title',
    'body_html',
    'product_type', 
    'vendor',
    'tags',
    'handle',
    'collection_titles' 
  ],
  filterableAttributes: [
    'handle',
    'status',
    'product_type',
    'vendor',
    'tags',
    'published_scope',
    'collection_ids',
    'collection_handles' 
  ],
  sortableAttributes: [
    'created_at',
    'updated_at',
    'published_at',
    'title'
  ],
  displayedAttributes: [
    'id',
    'admin_graphql_api_id',
    'title',
    'body_html',
    'handle',
    'product_type',
    'vendor',
    'tags',
    'status',
    'created_at',
    'updated_at',
    'published_at',
    'images',
    'options',
    'published_scope',
    'collection_ids',
    'collection_handles',
    'collection_titles'
  ],
  rankingRules: [
    'words',
    'typo', 
    'proximity',
    'attribute',
    'sort',
    'exactness'
  ],
};

// Collections Index Settings
const COLLECTIONS_SETTINGS = {
  searchableAttributes: [
    'title',
    'body_html',
    'handle'
  ],
  filterableAttributes: [
    'handle',
    'id',
    'published_scope',
    'sort_order'
  ],
  sortableAttributes: [
    'title',
    'updated_at',
    'published_at'
  ],
  displayedAttributes: [
    'id',
    'admin_graphql_api_id',
    'handle',
    'title',
    'body_html',
    'updated_at',
    'published_at',
    'sort_order',
    'template_suffix',
    'published_scope',
    'image'
  ],
  rankingRules: [
    'words',
    'typo',
    'proximity',
    'attribute',
    'sort',
    'exactness'
  ],
};

export async function setupProductsIndex() {
  try {
    console.log('🔄 Setting up MeiliSearch products index...');

    // 1) Check if index exists, create if it doesn't
    let indexExists = true;
    try {
      await adminClient.getIndex(PRODUCTS_INDEX);
      console.log('📁 Products index already exists, updating settings...');
    } catch (error: any) {
      const message = String(error?.message || error).toLowerCase();
      if (message.includes('not found')) {
        indexExists = false;
        console.log('📁 Creating new products index...');
        await adminClient.createIndex(PRODUCTS_INDEX, { primaryKey: 'id' });
        await new Promise(resolve => setTimeout(resolve, 100));
      } else {
        throw error;
      }
    }

    const index = adminClient.index(PRODUCTS_INDEX);

    // 2) Apply settings
    try {
      if (typeof index.updateSettings === 'function') {
        console.log('⚙️ Applying product settings...');
        const result = await index.updateSettings(PRODUCT_SETTINGS);
        console.log('✅ Product settings applied successfully');
        
        if (result.taskUid) {
          await adminClient.waitForTask(result.taskUid);
        }
      } else {
        throw new Error('updateSettings not available');
      }
    } catch (updateError) {
      console.warn('⚠️ updateSettings failed, using individual methods...');
      await applySettingsIndividually(index, PRODUCT_SETTINGS, 'products');
    }

    console.log('✅ Products index setup completed successfully');
    return true;
  } catch (error: any) {
    console.error('❌ Failed to setup products index:', error);
    
    const message = String(error?.message || error).toLowerCase();
    if (message.includes('api key') || message.includes('unauthorized')) {
      console.error('🔑 Authentication failed. Check your MEILI_MASTER_KEY.');
    } else if (message.includes('network') || message.includes('connect')) {
      console.error('🌐 Network error. Make sure MeiliSearch is running.');
    }
    
    throw error;
  }
}

export async function setupCollectionsIndex() {
  try {
    console.log('🔄 Setting up MeiliSearch collections index...');

    // 1) Check if index exists, create if it doesn't
    let indexExists = true;
    try {
      await adminClient.getIndex(COLLECTIONS_INDEX);
      console.log('📁 Collections index already exists, updating settings...');
    } catch (error: any) {
      const message = String(error?.message || error).toLowerCase();
      if (message.includes('not found')) {
        indexExists = false;
        console.log('📁 Creating new collections index...');
        await adminClient.createIndex(COLLECTIONS_INDEX, { primaryKey: 'id' });
        await new Promise(resolve => setTimeout(resolve, 100));
      } else {
        throw error;
      }
    }

    const index = adminClient.index(COLLECTIONS_INDEX);

    // 2) Apply settings
    try {
      if (typeof index.updateSettings === 'function') {
        console.log('⚙️ Applying collections settings...');
        const result = await index.updateSettings(COLLECTIONS_SETTINGS);
        console.log('✅ Collections settings applied successfully');
        
        if (result.taskUid) {
          await adminClient.waitForTask(result.taskUid);
        }
      } else {
        throw new Error('updateSettings not available');
      }
    } catch (updateError) {
      console.warn('⚠️ updateSettings failed, using individual methods...');
      await applySettingsIndividually(index, COLLECTIONS_SETTINGS, 'collections');
    }

    console.log('✅ Collections index setup completed successfully');
    return true;
  } catch (error: any) {
    console.error('❌ Failed to setup collections index:', error);
    
    const message = String(error?.message || error).toLowerCase();
    if (message.includes('api key') || message.includes('unauthorized')) {
      console.error('🔑 Authentication failed. Check your MEILI_MASTER_KEY.');
    } else if (message.includes('network') || message.includes('connect')) {
      console.error('🌐 Network error. Make sure MeiliSearch is running.');
    }
    
    throw error;
  }
}

// Setup both indexes
export async function setupAllIndexes() {
  try {
    console.log('🚀 Setting up all MeiliSearch indexes...');
    
    await setupProductsIndex();
    await setupCollectionsIndex();
    
    console.log('✅ All indexes setup completed successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to setup all indexes:', error);
    throw error;
  }
}

// Generic settings application function
async function applySettingsIndividually(index: any, settings: any, indexName: string) {
  const updates = [
    { method: 'updateSearchableAttributes', value: settings.searchableAttributes },
    { method: 'updateFilterableAttributes', value: settings.filterableAttributes },
    { method: 'updateSortableAttributes', value: settings.sortableAttributes },
    { method: 'updateDisplayedAttributes', value: settings.displayedAttributes },
    { method: 'updateRankingRules', value: settings.rankingRules },
  ];

  for (const update of updates) {
    if (typeof index[update.method] === 'function' && update.value) {
      try {
        console.log(`⚙️ Applying ${update.method} for ${indexName}...`);
        await index[update.method](update.value);
        console.log(`✅ ${update.method} applied for ${indexName}`);
      } catch (error) {
        console.error(`❌ Failed to apply ${update.method} for ${indexName}:`, error);
      }
    }
  }
}

// Utility functions
export async function productsIndexExists(): Promise<boolean> {
  try {
    await adminClient.getIndex(PRODUCTS_INDEX);
    return true;
  } catch (error) {
    return false;
  }
}

export async function collectionsIndexExists(): Promise<boolean> {
  try {
    await adminClient.getIndex(COLLECTIONS_INDEX);
    return true;
  } catch (error) {
    return false;
  }
}

export async function getProductsIndexStats() {
  try {
    const index = adminClient.index(PRODUCTS_INDEX);
    const stats = await index.getStats();
    return stats;
  } catch (error) {
    console.error('Error getting products index stats:', error);
    return null;
  }
}

export async function getCollectionsIndexStats() {
  try {
    const index = adminClient.index(COLLECTIONS_INDEX);
    const stats = await index.getStats();
    return stats;
  } catch (error) {
    console.error('Error getting collections index stats:', error);
    return null;
  }
}

// Search utility functions using searchClient
export async function searchProducts(query: string = '', options: any = {}) {
  try {
    const index = searchClient.index(PRODUCTS_INDEX);
    const results = await index.search(query, options);
    return results;
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
}

export async function searchCollections(query: string = '', options: any = {}) {
  try {
    const index = searchClient.index(COLLECTIONS_INDEX);
    const results = await index.search(query, options);
    return results;
  } catch (error) {
    console.error('Error searching collections:', error);
    throw error;
  }
}

export async function getProductByHandle(handle: string) {
  try {
    const index = searchClient.index(PRODUCTS_INDEX);
    const results = await index.search('', {
      filter: [`handle = "${handle}"`],
      limit: 1
    });
    return results.hits[0] || null;
  } catch (error) {
    console.error('Error getting product by handle:', error);
    throw error;
  }
}

export async function getCollectionByHandle(handle: string) {
  try {
    const index = searchClient.index(COLLECTIONS_INDEX);
    const results = await index.search('', {
      filter: [`handle = "${handle}"`],
      limit: 1
    });
    return results.hits[0] || null;
  } catch (error) {
    console.error('Error getting collection by handle:', error);
    throw error;
  }
}

export async function getProductsByCollection(collectionHandle: string) {
  try {
    const index = searchClient.index(PRODUCTS_INDEX);
    const results = await index.search('', {
      filter: [`collection_handles CONTAINS "${collectionHandle}"`],
      limit: 100
    });
    return results.hits;
  } catch (error) {
    console.error('Error getting products by collection:', error);
    throw error;
  }
}






// // lib/meilisearch/indexes.ts
// import { adminClient,searchClient } from './client';

// export const PRODUCTS_INDEX = 'products';
// export const COLLECTIONS_INDEX = 'collections';

// export interface Product {
//   id: string;
//   admin_graphql_api_id: string;
//   title: string;
//   body_html: string;
//   handle: string;
//   product_type: string;
//   vendor: string;
//   tags: string[];
//   status: 'active' | 'draft' | 'archived';
//   created_at: string;
//   updated_at: string;
//   published_at: string;
//   images: ProductImage[];
//   options: ProductOption[];
//   published_scope: 'global' | 'web' | 'point_of_sale';
// }

// export interface ProductImage {
//   id: string;
//   alt: string | null;
//   position: number;
//   product_id: string;
//   src: string;
//   width: number;
//   height: number;
//   created_at: string;
//   updated_at: string;
// }

// export interface ProductOption {
//   id: string;
//   product_id: string;
//   name: string;
//   position: number;
//   values: string[];
// }

// const PRODUCT_SETTINGS = {
//   searchableAttributes: [
//     'title',
//     'body_html',
//     'product_type', 
//     'vendor',
//     'tags',
//     'handle',
//     'collection_titles' 
//   ],
//   filterableAttributes: [
//      'handle',
//     'status',
//     'product_type',
//     'vendor',
//     'tags',
//     'published_scope',
//      'collection_ids',    // ✅ ADD THIS
//     'collection_handles' 
//   ],
//   sortableAttributes: [
//     'created_at',
//     'updated_at',
//     'published_at',
//     'title'
//   ],
//   displayedAttributes: [
//     'id',
//     'admin_graphql_api_id',
//     'title',
//     'body_html',
//     'handle',
//     'product_type',
//     'vendor',
//     'tags',
//     'status',
//     'created_at',
//     'updated_at',
//     'published_at',
//     'images',
//     'options',
//     'published_scope',
//       'collection_ids',    // ✅ ADD THIS
//     'collection_handles', // ✅ ADD THIS
//     'collection_titles'
//   ],
//   rankingRules: [
//     'words',
//     'typo', 
//     'proximity',
//     'attribute',
//     'sort',
//     'exactness'
//   ],
// };

// export async function setupProductsIndex() {
//   try {
//     console.log('🔄 Setting up MeiliSearch products index...');

//     // 1) Check if index exists, create if it doesn't
//     let indexExists = true;
//     try {
//       await adminClient.getIndex(PRODUCTS_INDEX);
//       console.log('📁 Products index already exists, updating settings...');
//     } catch (error: any) {
//       const message = String(error?.message || error).toLowerCase();
//       if (message.includes('not found')) {
//         indexExists = false;
//         console.log('📁 Creating new products index...');
//         await adminClient.createIndex(PRODUCTS_INDEX, { primaryKey: 'id' });
//         await new Promise(resolve => setTimeout(resolve, 100));
//       } else {
//         throw error;
//       }
//     }

//     const index = adminClient.index(PRODUCTS_INDEX);

//     // 2) Apply settings
//     try {
//       if (typeof index.updateSettings === 'function') {
//         console.log('⚙️ Applying product settings...');
//         const result = await index.updateSettings(PRODUCT_SETTINGS);
//         console.log('✅ Product settings applied successfully');
        
//         if (result.taskUid) {
//           await adminClient.waitForTask(result.taskUid);
//         }
//       } else {
//         throw new Error('updateSettings not available');
//       }
//     } catch (updateError) {
//       console.warn('⚠️ updateSettings failed, using individual methods...');
//       await applyProductSettingsIndividually(index);
//     }

//     console.log('✅ Products index setup completed successfully');
//     return true;
//   } catch (error: any) {
//     console.error('❌ Failed to setup products index:', error);
    
//     const message = String(error?.message || error).toLowerCase();
//     if (message.includes('api key') || message.includes('unauthorized')) {
//       console.error('🔑 Authentication failed. Check your MEILI_MASTER_KEY.');
//     } else if (message.includes('network') || message.includes('connect')) {
//       console.error('🌐 Network error. Make sure MeiliSearch is running.');
//     }
    
//     throw error;
//   }
// }

// async function applyProductSettingsIndividually(index: any) {
//   const updates = [
//     { method: 'updateSearchableAttributes', value: PRODUCT_SETTINGS.searchableAttributes },
//     { method: 'updateFilterableAttributes', value: PRODUCT_SETTINGS.filterableAttributes },
//     { method: 'updateSortableAttributes', value: PRODUCT_SETTINGS.sortableAttributes },
//     { method: 'updateDisplayedAttributes', value: PRODUCT_SETTINGS.displayedAttributes },
//     { method: 'updateRankingRules', value: PRODUCT_SETTINGS.rankingRules },
//   ];

//   for (const update of updates) {
//     if (typeof index[update.method] === 'function' && update.value) {
//       try {
//         console.log(`⚙️ Applying ${update.method}...`);
//         await index[update.method](update.value);
//         console.log(`✅ ${update.method} applied`);
//       } catch (error) {
//         console.error(`❌ Failed to apply ${update.method}:`, error);
//       }
//     }
//   }
// }

// // Utility functions
// export async function productsIndexExists(): Promise<boolean> {
//   try {
//     await adminClient.getIndex(PRODUCTS_INDEX);
//     return true;
//   } catch (error) {
//     return false;
//   }
// }

// export async function getProductsIndexStats() {
//   try {
//     const index = adminClient.index(PRODUCTS_INDEX);
//     const stats = await index.getStats();
//     return stats;
//   } catch (error) {
//     console.error('Error getting products index stats:', error);
//     return null;
//   }
// }