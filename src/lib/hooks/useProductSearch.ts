import { useState, useEffect } from 'react';

export interface Product {
  id: string;
  title: string;
  body_html: string;
  handle: string;
  product_type: string;
  vendor: string;
  tags: string[];
  status: string;
  images: Array<{
    id: string;
    src: string;
    alt: string | null;
  }>;
  created_at: string;
}

export interface SearchFilters {
  product_type?: string;
  vendor?: string;
  status?: string;
}

export function useProductSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [total, setTotal] = useState(0);

  const searchProducts = async (searchQuery: string, searchFilters: SearchFilters = {}) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setTotal(0);
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: searchQuery,
        limit: '20',
        ...(searchFilters.product_type && { product_type: searchFilters.product_type }),
        ...(searchFilters.vendor && { vendor: searchFilters.vendor }),
        ...(searchFilters.status && { status: searchFilters.status }),
      });

      const response = await fetch(`/api/products/search?${params}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setResults(data.products);
      setTotal(data.total);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts(query, filters);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, filters]);

  return {
    query,
    setQuery,
    results,
    loading,
    total,
    filters,
    setFilters,
    searchProducts,
  };
}