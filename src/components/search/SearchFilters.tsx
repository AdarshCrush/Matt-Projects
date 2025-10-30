import React from 'react';

interface SearchFiltersProps {
  filters: Record<string, string[]>;
  onAddFilter: (attribute: string, value: string) => void;
  onRemoveFilter: (attribute: string, value: string) => void;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ 
  filters, 
  onAddFilter, 
  onRemoveFilter 
}) => {
  // In a real app, you would fetch these from your Meilisearch index
const availableFilters = {
  category: ['Discussion', 'Question', 'Announcement', 'Help'],
  status: ['Open', 'Closed', 'Archived'],
  author: ['Admin', 'Moderator', 'Member'],
  tags: ['Important', 'Popular', 'New'],
};

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h3 className="font-semibold text-lg mb-4">Filters</h3>
      
      {Object.entries(availableFilters).map(([filterName, options]) => (
        <div key={filterName} className="mb-6">
          <h4 className="font-medium capitalize mb-2">{filterName}</h4>
          <div className="space-y-2">
            {options.map((option) => {
              const isActive = filters[filterName]?.includes(option);
              return (
                <div key={option} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`${filterName}-${option}`}
                    checked={isActive}
                    onChange={() => 
                      isActive 
                        ? onRemoveFilter(filterName, option) 
                        : onAddFilter(filterName, option)
                    }
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={`${filterName}-${option}`} className="ml-2 text-sm text-gray-700">
                    {option}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchFilters;