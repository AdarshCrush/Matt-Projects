"use client";

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

// Define types for your product data
interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  features?: string[];
  requirements?: string;
  deliveryTime?: string;
  supportDetails?: string;
}

const ProductPurchasePage = () => {
  const router = useRouter();
  const { productId } = router.query;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: '',
  });

  // Fetch product data
  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Replace with your actual API endpoint
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setQuantity(parseInt(e.target.value));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerDetails(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!product) return;
    
    try {
      // Submit order to your backend
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          productName: product.title,
          quantity,
          totalPrice: product.price * quantity,
          customerDetails,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error('Order submission failed');
      }

      const orderData = await orderResponse.json();
      
      // Redirect to order confirmation page
      router.push(`/order-confirmation/${orderData.orderId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order submission failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6 max-w-md bg-red-50 rounded-lg">
          <h2 className="text-xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6 max-w-md bg-yellow-50 rounded-lg">
          <h2 className="text-xl font-bold text-yellow-600 mb-2">Product Not Found</h2>
          <p className="text-yellow-700 mb-4">The requested product could not be found.</p>
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{product.title} - Purchase | Your Company Name</title>
        <meta name="description" content={`Purchase ${product.title} - ${product.description.substring(0, 160)}`} />
      </Head>

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Product Image and Details */}
                <div className="md:w-1/2">
                  <div className="bg-gray-100 rounded-lg overflow-hidden mb-6">
                    <img
                      src={product.image || '/placeholder-product.jpg'}
                      alt={product.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h1>
                  <p className="text-gray-600 mb-4">{product.category}</p>
                  
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">Description</h2>
                    <p className="text-gray-700">{product.description}</p>
                  </div>
                  
                  {product.features && product.features.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-lg font-semibold mb-2">Key Features</h2>
                      <ul className="list-disc pl-5 space-y-1">
                        {product.features.map((feature, index) => (
                          <li key={index} className="text-gray-700">{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {product.requirements && (
                    <div className="mb-6">
                      <h2 className="text-lg font-semibold mb-2">Requirements</h2>
                      <p className="text-gray-700">{product.requirements}</p>
                    </div>
                  )}
                </div>
                
                {/* Order Form */}
                <div className="md:w-1/2">
                  <div className="bg-blue-50 p-6 rounded-lg mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                      
                      <div className="flex items-center">
                        <label htmlFor="quantity" className="mr-2 text-gray-700">Quantity:</label>
                        <select
                          id="quantity"
                          value={quantity}
                          onChange={handleQuantityChange}
                          className="border border-gray-300 rounded-md px-3 py-1"
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium">${(product.price * quantity).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Tax:</span>
                        <span className="font-medium">$0.00</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                        <span>Total:</span>
                        <span>${(product.price * quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-semibold">Customer Information</h2>
                    
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={customerDetails.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={customerDetails.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={customerDetails.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company/Institution
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={customerDetails.company}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                        Additional Notes
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={3}
                        value={customerDetails.notes}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    
                    <div className="pt-4">
                      <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Confirm Purchase
                      </button>
                    </div>
                    
                    <div className="text-center text-sm text-gray-500">
                      By completing your purchase, you agree to our <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a>.
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
            {/* Delivery and Support Information */}
            {(product.deliveryTime || product.supportDetails) && (
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.deliveryTime && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-1">Delivery</h3>
                      <p className="text-sm text-gray-600">{product.deliveryTime}</p>
                    </div>
                  )}
                  
                  {product.supportDetails && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-1">Support</h3>
                      <p className="text-sm text-gray-600">{product.supportDetails}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPurchasePage;