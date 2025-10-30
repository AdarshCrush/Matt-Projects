'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  title: string;
  handle: string;
  body_html: string;
  vendor: string;
  product_type: string;
  status: string;
  tags: string[];
  images: Array<{
    src: string;
    alt: string | null;
  }>;
  published_at: string;
}

interface CollectionData {
  collection: {
    id: string;
    handle: string;
    title: string;
  };
  products: Product[];
  count: number;
}

interface CollectionByIdProps {
  collectionId: string;
}

export default function CollectionById({ collectionId }: CollectionByIdProps) {
  const [data, setData] = useState<CollectionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCollectionById() {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/collections/id/${collectionId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const collectionData = await response.json();
        
        if (collectionData.success) {
          setData(collectionData);
        } else {
          throw new Error(collectionData.error || 'Unknown error from API');
        }
      } catch (err) {
        console.error('❌ Fetch error:', err);
        setError(err instanceof Error ? err.message : 'An error occurred while fetching collection');
      } finally {
        setLoading(false);
      }
    }

    fetchCollectionById();
  }, [collectionId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="text-gray-400 mt-4">Loading collection {collectionId}...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-white mb-2">Collection Not Found</h2>
            <p className="text-gray-400 mb-4">{error}</p>
            <p className="text-gray-500 text-sm mb-4">
              Collection ID: {collectionId}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-white mb-2">No Products Found</h2>
            <p className="text-gray-400">No products available in collection {collectionId}.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Collection Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            {data.collection.title}
          </h1>
          <div className="text-gray-400 space-y-2">
            <p>Collection ID: {data.collection.id}</p>
            {data.collection.handle && (
              <p>Handle: {data.collection.handle}</p>
            )}
            <p className="text-lg">
              {data.count} {data.count === 1 ? 'product' : 'products'} found
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.products.map((product) => (
            <div 
              key={product.id} 
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              {/* Product Image */}
              <div className="h-64 bg-gray-700 flex items-center justify-center overflow-hidden">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0].src}
                    alt={product.images[0].alt || product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-gray-400 text-center p-4">
                    <div className="text-4xl mb-2">🖼️</div>
                    <p className="text-sm">No Image</p>
                  </div>
                )}
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-white mb-2 line-clamp-2 min-h-[3rem]">
                  <Link 
                    href={`/products/${product.handle}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {product.title}
                  </Link>
                </h2>
                
                <div className="space-y-2 text-sm text-gray-300 mb-3">
                  {product.vendor && (
                    <p className="flex items-center">
                      <span className="font-medium text-white mr-2">Brand:</span> 
                      {product.vendor}
                    </p>
                  )}
                  {product.product_type && (
                    <p className="flex items-center">
                      <span className="font-medium text-white mr-2">Type:</span>
                      {product.product_type}
                    </p>
                  )}
                  <p className="flex items-center">
                    <span className="font-medium text-white mr-2">Status:</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.status === 'active' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-600 text-gray-300'
                    }`}>
                      {product.status}
                    </span>
                  </p>
                </div>

                {/* Description Preview */}
                {product.body_html && (
                  <div className="mb-3">
                    <p className="text-gray-400 text-xs line-clamp-2">
                      {product.body_html.replace(/<[^>]*>/g, '')}
                    </p>
                  </div>
                )}

                {/* Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {product.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-600 text-white rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {product.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-600 text-gray-300 rounded text-xs">
                          +{product.tags.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div className="mt-2">
                  <Link
                    href={`/products/${product.handle}`}
                    className="block w-full bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition-colors font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}