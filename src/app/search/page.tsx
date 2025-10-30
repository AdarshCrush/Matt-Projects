'use client';

import { useSearch } from '@/lib/hooks/useProductSearch';
import SearchBar from '@/components/search/SearchBar';
import SearchResults from '@/components/search/SearchResults';
import SearchFilters from '@/components/search/SearchFilters';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function SearchPage() {
  const {
    query,
    setQuery,
    results,
    isSearching,
    filters,
    addFilter,
    removeFilter,
  } = useSearch();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Topic Search</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <SearchFilters 
            filters={filters} 
            onAddFilter={addFilter}
            onRemoveFilter={removeFilter}
          />
        </div>
        
        <div className="md:col-span-3">
          <SearchBar query={query} setQuery={setQuery} />
          
          {isSearching ? (
            <div className="flex justify-center mt-8">
              <LoadingSpinner />
            </div>
          ) : (
            <SearchResults results={results} />
          )}
        </div>
      </div>
    </div>
  );
}