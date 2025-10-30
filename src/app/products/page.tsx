import { searchClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';
import Link from 'next/link';

interface Product {
  id: string;
  title: string;
  handle: string;
  status: string;
  vendor: string;
  product_type: string;
  images: any[];
  tags: string[];
}

export default async function ProductsPage() {
  let products: Product[] = [];
  
  try {
    const index = searchClient.index(PRODUCTS_INDEX);
    const results = await index.search('', {
      limit: 100,
      attributesToRetrieve: [
        'id',
        'title',
        'handle',
        'status',
        'vendor',
        'product_type',
        'images',
        'tags',
         'variants'
      ]
    });
    
    products = results.hits as Product[];
  } catch (error) {
    console.error('Error fetching products:', error);
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-white mb-8">All Products ({products.length})</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              {/* Product Image */}
              <div className="h-48 bg-gray-700 flex items-center justify-center">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0].src}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400">No Image</span>
                )}
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <h2 className="text-xl font-semibold text-white mb-2">
                  <Link 
                    href={`/products/${product.handle}`}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {product.title}
                  </Link>
                </h2>
                
                <div className="space-y-1 text-sm text-gray-300">
                  {product.vendor && (
                    <p><span className="font-medium">Vendor:</span> {product.vendor}</p>
                  )}
                  {product.product_type && (
                    <p><span className="font-medium">Type:</span> {product.product_type}</p>
                  )}
                  <p>
                    <span className="font-medium">Status:</span>{' '}
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.status === 'active' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-600 text-gray-300'
                    }`}>
                      {product.status}
                    </span>
                  </p>
                </div>

                {/* Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="mt-3">
                    <div className="flex flex-wrap gap-1">
                      {product.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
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

                <div className="mt-4">
                  <Link
                    href={`/products/${product.handle}`}
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}