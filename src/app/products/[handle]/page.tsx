'use client'

import React, { useState, useRef } from 'react';
import { notFound } from 'next/navigation';
import { searchClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';
import data from '../../utilities/categories.json'
import { 
  Play, 
  Download,
  ShoppingCart,
  Star,
  CheckCircle,
  Eye,
  Users,
  PlayCircle,
  X,
  Clock,
  Award,
  Heart,
  Share2,
  Bookmark,
  ChevronRight,
  Cpu,
  Code,
  GitBranch,
  Shield,
  Zap,
  CloudLightning,
  Mail,
  Phone,
  MessageCircle
} from 'lucide-react';

interface ProductPageProps {
  params: {
    handle: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const { handle } = params;

  // State for the interactive components
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showContactModal, setShowContactModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Try to find product in MeiliSearch first
  const [product, setProduct] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function fetchProduct() {
      try {
        console.log(`🔍 Searching for product with handle: ${handle}`);
        
        const index = searchClient.index(PRODUCTS_INDEX);
        
        const results = await index.search('', {
          filter: [`handle = "${handle.replace(/"/g, '\\"')}"`],
          limit: 1,
          attributesToRetrieve: [
            'id',
            'title',
            'body_html',
            'vendor',
            'product_type',
            'status',
            'tags',
            'handle',
            'images',
            'options',
            'variants',
            'published_at',
            'updated_at'
          ]
        });

        console.log(`📊 Search results:`, {
          hits: results.hits.length,
          query: results.query,
          processingTimeMs: results.processingTimeMs
        });

        if (results.hits.length > 0) {
          const foundProduct = results.hits[0] as any;
          console.log(`✅ Found product:`, { id: foundProduct.id, title: foundProduct.title ,foundProduct});
          setProduct(foundProduct);
        } else {
          // If not found in MeiliSearch, try to find in local JSON data
          console.log(`🔍 Product not found in search, checking local data...`);
          await checkLocalData();
        }
      } catch (err: any) {
        console.error('❌ Error fetching product:', err);
        setError(err.message);
        // Fallback to local data
        await checkLocalData();
      } finally {
        setLoading(false);
      }
    }

    async function checkLocalData() {
      try {
        // Parse the handle to extract course and project info
        // Assuming handle format: "courseName-projectTitle"
        const handleParts = handle.split('-');
        if (handleParts.length >= 2) {
          const courseName = decodeURI(handleParts[0]);
          const projectTitle = decodeURI(handleParts.slice(1).join('-'));
          
          const courses = data.course.find(item => 
            item.courseName === courseName
          );
          
          if (courses) {
            const courseCategory = courses.projects.find(proj => 
              proj.title === projectTitle
            );
            
            if (courseCategory) {
              console.log(`✅ Found product in local data:`, courseCategory);
               
              // Convert local data to product format
              setProduct({
                ...courseCategory,
                title: courseCategory.title,
                body_html: courseCategory.content,
                vendor: courses.courseName,
                product_type: 'Project',
                status: 'active',
                tags: courseCategory.features || [],
                images: [{ src: `/courseImage/${courseCategory.imageUrl}` }],
                price:courseCategory,
                handle: handle
              });
              return;
            }
          }
        }
        console.log(`❌ Product not found in local data either`);
        setError('Product not found');
      } catch (err) {
        console.error('Error checking local data:', err);
        setError('Product not found');
      }
    }

    fetchProduct();
  }, [handle]);

  // Data configurations (from your old code)
  const specifications = [
    { label: "Project Type", value: "Hardware + Software", icon: Cpu },
    { label: "Programming Language", value: "Embedded C, Python", icon: Code },
    { label: "Platform", value: "Arduino/Raspberry Pi", icon: GitBranch },
    { label: "Components", value: "Sensors, Microcontroller, Display", icon: Cpu },
    { label: "Delivery Time", value: "3-5 Working Days", icon: Clock },
    { label: "Support", value: "24x7 Lifetime", icon: Shield }
  ];

  const stats = [
    { value: "500+", label: "Projects Delivered", color: "from-blue-500 to-cyan-500" },
    { value: "99.9%", label: "Client Satisfaction", color: "from-green-500 to-emerald-500" },
    { value: "24/7", label: "Support Available", color: "from-purple-500 to-violet-500" },
    { value: "4.9★", label: "Average Rating", color: "from-amber-500 to-orange-500" }
  ];

  const quickActions = [
    { icon: Play, label: "Watch Demo", color: "from-blue-500 to-cyan-500", onClick: () => setIsVideoModalOpen(true) },
    { icon: Eye, label: "Live Preview", color: "from-green-500 to-emerald-500", onClick: () => {} },
    { icon: Download, label: "Resources", color: "from-purple-500 to-violet-500", onClick: () => {} }
  ];

  const contactMethods = [
    { icon: Phone, label: "Call Expert", value: "+91-9876543210", color: "from-green-500 to-emerald-500" },
    { icon: Mail, label: "Email Support", value: "support@projects.com", color: "from-blue-500 to-cyan-500" },
    { icon: MessageCircle, label: "Live Chat", value: "Available 24/7", color: "from-purple-500 to-violet-500" }
  ];

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  // Error state - product not found
  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-red-400 to-pink-600 rounded-full flex items-center justify-center">
            <X className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Product Not Found</h2>
          <p className="text-gray-600 text-sm">The requested product could not be found.</p>
        </div>
      </div>
    );
  }

  // Helper function to strip HTML tags
  const stripHtml = (html: string) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 py-6 relative z-10">
        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          
          {/* Media Section */}
          <div className="space-y-4">
            {/* Main Project Display */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-50 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl border border-white/20">
                <div className="aspect-video relative  flex items-center justify-center"   style={{ 
      backgroundImage: `url(${product.images?.[0]?.src || '/placeholder-image.jpg'})`
    }}>
                  {/* Project Visualization */}
                  <div className="text-center space-y-6">
                    <div className="flex justify-center space-x-8">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg shadow-lg flex items-center justify-center transform hover:scale-110 transition-all duration-300 delay-200">
                        <CloudLightning className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    <div className="flex justify-center">
                      <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full shadow-lg animate-pulse"></div>
                    </div>
                  </div>

                  {/* Play Button */}
                  <button 
                    onClick={() => setIsVideoModalOpen(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-500"
                  >
                    <div className="bg-white/20 backdrop-blur-lg border-2 border-white/30 rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110 scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100">
                      <PlayCircle className="w-12 h-12 text-white" />
                    </div>
                  </button>

                  {/* Badges */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      <span>Live Demo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-3">
              {quickActions.map((action, index) => (
                <button 
                  key={index}
                  onClick={action.onClick}
                  className={`bg-gradient-to-r ${action.color} text-white p-3 rounded-xl flex flex-col items-center space-y-1 transition-all duration-300 transform hover:scale-105 text-xs font-medium`}
                >
                  <action.icon className="w-4 h-4" />
                  <span>{action.label}</span>
                </button>
              ))}
            </div>

            {/* Social Actions */}
            <div className="flex justify-center space-x-3">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isLiked ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-red-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-300">
                <Share2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isBookmarked ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-blue-50'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            {/* Project Header */}
            <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {product.vendor || 'Project'}
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                      <Award className="w-3 h-3" />
                      <span>Best Seller</span>
                    </div>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {product.title}
                  </h1>
                  <div className="flex items-center space-x-4 text-xs text-gray-600">
                    <div className="flex items-center space-x-1">
                      <div className="flex">
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className="w-3 h-3 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="font-semibold text-gray-900">4.8</span>
                      <span>(124)</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>2,341</span>
                    </div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-2xl font-bold text-blue-600">{product.price}</div>
                  <div className="text-sm text-gray-500 line-through">₹6000</div>
                  <div className="text-xs text-green-600 font-semibold bg-green-50 px-1 py-0.5 rounded-full">
                    Save ₹2000
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <p className="text-gray-700 text-sm leading-relaxed mb-2 line-clamp-3">
                  {stripHtml(product.body_html)}
                </p>
                
                {showFullDescription && (
                  <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div 
                      className="text-gray-600 text-sm leading-relaxed prose prose-sm"
                      dangerouslySetInnerHTML={{ __html: product.body_html }}
                    />
                  </div>
                )}
                
                <button 
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-blue-600 hover:text-blue-700 text-xs font-semibold flex items-center space-x-1"
                >
                  <span>{showFullDescription ? 'Show Less' : 'Read More'}</span>
                  <ChevronRight className={`w-3 h-3 transform transition-transform duration-300 ${showFullDescription ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                
                <button 
                  onClick={() => setShowContactModal(true)}
                  className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm"
                >
                  <Users className="w-4 h-4" />
                  <span>Contact Expert</span>
                </button>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-blue-50 rounded-lg p-2 border border-blue-100">
                  <Clock className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <div className="text-gray-600">Delivery</div>
                  <div className="font-semibold text-gray-900">3-5 Days</div>
                </div>
                <div className="bg-green-50 rounded-lg p-2 border border-green-100">
                  <Shield className="w-4 h-4 text-green-600 mx-auto mb-1" />
                  <div className="text-gray-600">Warranty</div>
                  <div className="font-semibold text-gray-900">1 Year</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-2 border border-purple-100">
                  <Zap className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                  <div className="text-gray-600">Support</div>
                  <div className="font-semibold text-gray-900">24/7</div>
                </div>
              </div>
            </div>

            {/* Features */}
            {product.tags && product.tags.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-white/20">
                <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  Project Features
                </h3>
                <div className="grid gap-2">
                  {product.tags.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs Section */}
        <div className="max-w-6xl mx-auto mt-8">
          <div className="bg-white rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex space-x-6 px-6">
                {['Overview', 'Specifications', 'Support'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={`py-4 px-3 font-semibold border-b-2 transition-all duration-300 text-sm ${
                      activeTab === tab.toLowerCase()
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Project Overview</h4>
                    <div 
                      className="text-gray-700 text-sm leading-relaxed mb-4 prose prose-sm"
                      dangerouslySetInnerHTML={{ __html: product.body_html }}
                    />
                    {product.tags && product.tags.length > 0 && (
                      <div className="space-y-2">
                        {product.tags.map((feature: string, index: number) => (
                          <div key={index} className="flex items-center space-x-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                    <h5 className="font-bold text-gray-900 mb-3 text-sm">Key Benefits</h5>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span>Real-time monitoring and alerts</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-green-500" />
                        <span>Enhanced safety features</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CloudLightning className="w-4 h-4 text-purple-500" />
                        <span>Cloud-based analytics</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="grid md:grid-cols-2 gap-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <spec.icon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-gray-600 text-sm font-medium">{spec.label}</div>
                        <div className="text-gray-900 font-semibold">{spec.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'support' && (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-gray-900 mb-2">24/7 Project Support</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Get lifetime free help and guidance for your project
                  </p>
                  <button 
                    onClick={() => setShowContactModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
                  >
                    Contact Support
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="max-w-6xl mx-auto mt-8 px-4">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted by Engineering Teams</h3>
            <p className="text-gray-600 text-sm">Join thousands of successful project builders</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-4 text-center shadow-lg border border-gray-100">
                <div className={`text-lg font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 text-xs font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden">
            <button 
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-3 right-3 z-10 bg-black/50 hover:bg-red-600 text-white p-2 rounded-full transition-all duration-300 z-20"
            >
              <X className="w-4 h-4" />
            </button>

            <video
              ref={videoRef}
              controls
              className="w-full h-full object-cover"
              poster={product.images?.[0]?.src}
            >
              <source src="/videos/project-demo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="relative bg-white rounded-2xl max-w-md w-full p-6">
            <button 
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-gray-900 mb-2">Contact Project Expert</h3>
            <p className="text-gray-600 text-sm mb-6">Get personalized assistance for your project</p>

            <div className="space-y-3">
              {contactMethods.map((method, index) => (
                <div key={index} className={`p-3 rounded-xl bg-gradient-to-r ${method.color} text-white`}>
                  <div className="flex items-center space-x-3">
                    <method.icon className="w-5 h-5" />
                    <div>
                      <div className="font-semibold text-sm">{method.label}</div>
                      <div className="text-xs opacity-90">{method.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 text-xs">
                💡 <strong>Pro Tip:</strong> Mention project code <code className="bg-yellow-100 px-1 rounded">TWFD-2024</code> for priority support
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Generate static params if needed
// export async function generateStaticParams() {
//   try {
//     const index = searchClient.index(PRODUCTS_INDEX);
//     const results = await index.search('', {
//       attributesToRetrieve: ['handle'],
//       limit: 100,
//     });

//     console.log(`📦 Generating static params for ${results.hits.length} products`);

//     return results.hits.map((product: any) => ({
//       handle: product.handle,
//     }));
//   } catch (error) {
//     console.error('❌ Error generating static params:', error);
//     return [];
//   }
// }