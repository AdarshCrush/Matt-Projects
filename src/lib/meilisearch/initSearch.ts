// import { checkMeiliSearchHealth } from './client';
// import { setupTopicsIndex, topicsIndexExists } from './indexes';

// export async function initializeSearch() {
//   try {
//     // Check MeiliSearch server health
//     const isHealthy = await checkMeiliSearchHealth();
//     if (!isHealthy) {
//       throw new Error('MeiliSearch server is not available');
//     }

//     // Initialize products index if it doesn't exist
//     if (!(await topicsIndexExists())) {
//       await setupTopicsIndex();
//       console.log('Products index created and configured');
//     } else {
//       console.log('Products index already exists');
//     }

//     return true;
//   } catch (error) {
//     console.error('Search initialization failed:', error);
//     throw error;
//   }
// }

import { useState, useEffect } from 'react';
import { searchTopics } from './search';  // Changed from '../lib/meilisearch/search'
import { Topic } from './indexes';  // Changed from '../lib/meilisearch/indexes'

export const useSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Topic[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const search = async () => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const filterString = Object.entries(filters)
        .map(([key, values]) => 
          values.map(value => `${key} = "${value}"`).join(' OR ')
        )
        .join(' AND ');

      const { hits } = await searchTopics(query, filterString);
      setResults(hits);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const addFilter = (attribute: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [attribute]: [...(prev[attribute] || []), value],
    }));
  };

  const removeFilter = (attribute: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [attribute]: prev[attribute]?.filter(v => v !== value) || [],
    }));
  };

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      search();
    }, 300);

    return () => clearTimeout(timer);
  }, [query, filters]);

  return {
    query,
    setQuery,
    results,
    isSearching,
    filters,
    addFilter,
    removeFilter,
  };
};