'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

const categories = [
  { id: 'handbag', name: 'Handbags' },
  { id: 'backpack', name: 'Backpacks' },
  { id: 'suitcase', name: 'Suitcases' },
  { id: 'wallet', name: 'Wallets' },
  { id: 'accessory', name: 'Accessories' },
];

const priceRanges = [
  { id: '0-50', name: 'Under $50' },
  { id: '50-100', name: '$50 - $100' },
  { id: '100-200', name: '$100 - $200' },
  { id: '200-500', name: '$200 - $500' },
  { id: '500', name: 'Over $500' },
];

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const handleCategoryChange = (categoryId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (params.get('category') === categoryId) {
      params.delete('category');
    } else {
      params.set('category', categoryId);
    }
    router.push(`/shop?${params.toString()}`);
  };

  const handlePriceChange = (min: number, max: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('priceMin', min.toString());
    params.set('priceMax', max.toString());
    router.push(`/shop?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push('/shop');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg">Filters</h3>
        <button 
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:underline"
        >
          Clear all
        </button>
      </div>
      
      <div className="mb-8">
        <h4 className="font-medium mb-4">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center">
              <input
                type="checkbox"
                id={`cat-${category.id}`}
                checked={searchParams.get('category') === category.id}
                onChange={() => handleCategoryChange(category.id)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor={`cat-${category.id}`} className="ml-3 text-sm text-gray-600">
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-8">
        <h4 className="font-medium mb-4">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range) => {
            const [min, max] = range.id.split('-').map(Number);
            return (
              <div key={range.id} className="flex items-center">
                <input
                  type="radio"
                  id={`price-${range.id}`}
                  name="price-range"
                  checked={
                    (searchParams.get('priceMin') === (min || '0').toString() && 
                     searchParams.get('priceMax') === (max || '1000').toString())
                  }
                  onChange={() => handlePriceChange(min || 0, max || 1000)}
                  className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={`price-${range.id}`} className="ml-3 text-sm text-gray-600">
                  {range.name}
                </label>
              </div>
            );
          })}
        </div>
      </div>
      
      <div>
        <h4 className="font-medium mb-4">Custom Price Range</h4>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">${priceRange[0]}</span>
          <span className="text-sm text-gray-600">${priceRange[1]}</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            onMouseUp={() => handlePriceChange(priceRange[0], priceRange[1])}
            className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            onMouseUp={() => handlePriceChange(priceRange[0], priceRange[1])}
            className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}