'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useProductSearch, Product } from '@/lib/hooks/useProductSearch';
import { useRouter } from 'next/navigation';

const HeroSection = () => {
  const router = useRouter();
  const [activeButton, setActiveButton] = useState('embedded');
  const [showResults, setShowResults] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const sectionRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightContentRef = useRef(null);
  const techButtonsRef = useRef(null);

  const {
    query,
    setQuery,
    results,
    isSearching,
  } = useProductSearch();

  // Background carousel images
  const backgroundImages = [
    '/images/md1.jpg', 
    '/images/md3.jpg', 
    '/images/team7.jpg',
    '/images/team8.jpg'
  ];

  // Handle page load animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
        rootMargin: '-50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Auto-change background images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  // Color definitions - Dark theme
  const colors = {
    primary: '#FFFFFF',
    secondary: '#E5E7EB',
    accent: '#FFAA00',
    dark: '#1F2937',
    darker: '#111827',
    overlay: 'rgba(0, 0, 0, 0.7)',
  };

  // Custom SVG Icons (keep your existing icons)
  const EmbeddedIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth={2} />
      <circle cx="8" cy="10" r="2" strokeWidth={2} />
      <circle cx="16" cy="10" r="2" strokeWidth={2} />
    </svg>
  );

  const SoftwareIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <polyline points="16,18 22,12 16,6" strokeWidth={2} />
      <polyline points="8,6 2,12 8,18" strokeWidth={2} />
    </svg>
  );

  const MachineLearningIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  );

  const RoboticIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect width="18" height="10" x="3" y="11" rx="2" strokeWidth={2} />
      <circle cx="12" cy="5" r="2" strokeWidth={2} />
      <path d="m12 7v4" strokeWidth={2} />
      <line x1="8" x2="8" y1="16" y2="16" strokeWidth={2} />
      <line x1="16" x2="16" y1="16" y2="16" strokeWidth={2} />
    </svg>
  );

  const SearchIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="8" strokeWidth={2} />
      <path d="m21 21-4.35-4.35" strokeWidth={2} />
    </svg>
  );

  const ClearIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  // Button configurations
  const buttons = [
    {
      id: 'embedded',
      label: 'Embedded Technology',
      icon: <EmbeddedIcon />,
      image: '/images/i1.jpg'
    },
    {
      id: 'software',
      label: 'Software',
      icon: <SoftwareIcon />,
      image: '/images/i3.jpeg'
    },
    {
      id: 'machine-learning',
      label: 'Machine Learning',
      icon: <MachineLearningIcon />,
      image: '/images/i4.jpg'
    },
    {
      id: 'robotic',
      label: 'Robotic',
      icon: <RoboticIcon />,
      image: '/images/i2.jpg'
    }
  ];

  const activeButtonData = buttons.find(btn => btn.id === activeButton);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setShowResults(e.target.value.length > 0);
  };

  const clearSearch = () => {
    setQuery('');
    setShowResults(false);
  };

  const handleViewProduct = (productHandle: string) => {
    console.log(productHandle);
  
    // Navigate to product page using handle
    router.push(`/products/${productHandle}`);
  };

  // Helper function to strip HTML tags from body_html
  const stripHtml = (html: string) => {
    return html.replace(/<[^>]*>/g, '');
  };

  // Helper function to get first image
  const getFirstImage = (product: Product) => {
    return product.images?.[0]?.src || '/images/placeholder.jpg';
  };

  // Animation styles (keep your existing animation styles)
  const leftContentStyle = {
    transform: isLoaded && isVisible 
      ? 'translateX(0) translateY(0)' 
      : 'translateX(-100px) translateY(20px)',
    opacity: isLoaded && isVisible ? 1 : 0,
    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  };

  const rightContentStyle = {
    transform: isLoaded && isVisible 
      ? 'translateX(0) translateY(0)' 
      : 'translateX(100px) translateY(20px)',
    opacity: isLoaded && isVisible ? 1 : 0,
    transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s',
  };

  return (
    <div 
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden px-2 pt-10" 
      style={{ 
        fontFamily: 'Poppins, sans-serif'
      }}
    >
      {/* Carousel Background */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentBgIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}
        {/* Dark overlay */}
        <div 
          className="absolute inset-0" 
          style={{ backgroundColor: colors.overlay }}
        />
      </div>

      {/* Carousel Indicators */}
      <div className="absolute top-4 right-4 sm:top-165 sm:right-90 z-20 flex space-x-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBgIndex(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentBgIndex 
                ? 'bg-yellow-500 scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen lg:min-h-[80vh]">
          
          {/* Left Side Content */}
          <div 
            ref={leftContentRef}
            className="space-y-6 sm:space-y-8 order-2 lg:order-1"
            style={leftContentStyle}
          >
            {/* Title and Description */}
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white">
                Matt{' '}
                <span className="bg-black bg-clip-text text-transparent">
                  Products
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-lg text-gray-200">
                Discover our innovative product portfolio. 
                From embedded systems to AI solutions, explore cutting-edge technology products.
              </p>
            </div>

            {/* Search Bar Container */}
            <div className="relative max-w-md lg:max-w-lg">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={query}
                  onChange={handleSearchChange}
                  onFocus={() => query.length > 0 && setShowResults(true)}
                  placeholder="Search products..."
                  className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 pr-12 rounded-full border-2 focus:outline-none transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 text-sm sm:text-base lg:text-lg hover:bg-white/15 focus:bg-white/20"
                  style={{ 
                    borderColor: 'white',
                    boxShadow: '0 4px 20px rgba(217, 119, 6, 0.3)'
                  }}
                />
                <div className="absolute right-3 flex items-center">
                  {query && (
                    <button
                      onClick={clearSearch}
                      className="p-1 mr-1 text-gray-300 hover:text-white transition-colors duration-300 hover:scale-110"
                      title="Clear search"
                    >
                      <ClearIcon />
                    </button>
                  )}
                  <button 
                    className="p-2 lg:p-3 rounded-full transition-all duration-300 bg-white hover:scale-110 hover:shadow-lg"
                    title="Search"
                  >
                    <SearchIcon />
                  </button>
                </div>
              </div>
              
              {isSearching && (
                <div className="absolute left-0 right-0 mt-2 text-center">
                  <span className="inline-block px-3 py-1 text-sm rounded-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-white animate-pulse">
                    Searching...
                  </span> 
                </div>
              )}

              {/* Search Results Dropdown */}
              {showResults && (
                <div className="absolute z-50 mt-2 w-full bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-600 backdrop-blur-lg animate-fadeIn"
                  style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                  <div className="p-4 border-b border-gray-600 bg-gray-900/50 sticky top-0">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium text-white">Product Search Results</h4>
                      <button
                        onClick={() => setShowResults(false)}
                        className="p-1 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-700"
                        title="Close search results"
                      >
                        <ClearIcon />
                      </button>
                    </div>
                  </div>

                  {isSearching ? (
                    <div className="flex justify-center items-center p-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                    </div>
                  ) : results.length > 0 ? (
                    <div className="divide-y divide-gray-600">
                      {results.map((product: Product) => (
                        <div key={product.id} className="p-4 hover:bg-gray-700/50 transition-colors duration-200 cursor-pointer">
                          <div className="flex gap-4">
                            {/* Product Image */}
                            <div className="flex-shrink-0">
                              <img
                                src={getFirstImage(product)}
                                alt={product.title}
                                className="w-16 h-16 rounded-lg object-cover"
                              />
                            </div>
                            
                            {/* Product Info */}
                            <div 
                              className="flex-1 min-w-0"
                              onClick={() => handleViewProduct(product.handle)}
                            >
                              <h3 className="font-medium text-white mb-2 leading-tight">{product.title}</h3>
                              <p className="text-sm text-gray-300 line-clamp-2 mb-2">
                                {stripHtml(product.body_html)}
                              </p>
                              
                              <div className="flex flex-wrap gap-2">
                                {/* Product Type */}
                                {product.product_type && (
                                  <span className="bg-blue-600 text-xs px-2 py-1 rounded-full text-white">
                                    {product.product_type}
                                  </span>
                                )}
                                
                                {/* Vendor */}
                                {product.vendor && (
                                  <span className="bg-green-600 text-xs px-2 py-1 rounded-full text-white">
                                    {product.vendor}
                                  </span>
                                )}
                                
                                {/* Tags */}
                                {product.tags.slice(0, 2).map(tag => (
                                  <span key={tag} className="bg-gray-700 text-xs px-2 py-1 rounded-full text-gray-300">
                                    {tag}
                                  </span>
                                ))}
                                
                                {product.tags.length > 2 && (
                                  <span className="text-xs text-gray-400 px-2 py-1">
                                    +{product.tags.length - 2} more
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {/* View Button */}
                            <button 
                              onClick={() => handleViewProduct(product.handle)}
                              className="px-3 py-1.5 sm:px-4 sm:py-2 text-white text-sm rounded-lg hover:opacity-90 transition-all duration-200 whitespace-nowrap shadow-sm bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 hover:scale-105 self-start"
                              title="View product details"
                            >
                              View
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-gray-400">
                      <div className="mb-2 flex justify-center">
                        <SearchIcon />
                      </div>
                      <p>No products found matching "{query}"</p>
                      <p className="text-sm mt-1">Try different keywords or browse our categories below.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Technology Buttons - Keep your existing buttons code */}
            <div 
              ref={techButtonsRef}
              className="space-y-3 sm:space-y-4"
              style={{
                transform: isLoaded && isVisible 
                  ? 'translateY(0)' 
                  : 'translateY(30px)',
                opacity: isLoaded && isVisible ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s',
              }}
            >
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-4 text-white">Product Categories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                {buttons.map((button, index) => (
                  <button
                    key={button.id}
                    onClick={() => setActiveButton(button.id)}
                    className={`group flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 lg:px-8 lg:py-5 rounded-xl font-medium transition-all duration-500 text-left backdrop-blur-sm text-sm sm:text-base lg:text-lg hover:scale-105 transform-gpu ${
                      activeButton === button.id
                        ? 'bg-white/20 shadow-lg scale-[1.02] border-2 border-white animate-float'
                        : 'bg-white/10 hover:bg-white/15 border-2 border-transparent hover:border-white/20'
                    }`}
                    style={{
                      color: colors.primary,
                      boxShadow: activeButton === button.id ? '0 8px 25px rgba(234, 179, 8, 0.3)' : 'none',
                      animationDelay: `${index * 0.1}s`,
                      transform: isLoaded && isVisible 
                        ? 'translateX(0) translateY(0)' 
                        : 'translateX(-20px) translateY(10px)',
                      opacity: isLoaded && isVisible ? 1 : 0,
                      transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.6 + index * 0.1}s, transform 0.3s ease-in-out`,
                    }}
                  >
                    <div className={`flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${
                      activeButton === button.id ? 'text-yellow-500' : 'text-white'
                    }`}>
                      {button.icon}
                    </div>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {button.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Laptop Mockup with Image (keep your existing code) */}
       
 <div 
            className="flex justify-center items-center order-1 lg:order-2"
            style={rightContentStyle}
          >
            <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
              {/* Laptop Frame */}
              <div className="relative group">
                {/* Laptop Screen */}
                <div className="bg-gray-800 rounded-t-xl sm:rounded-t-2xl p-2 sm:p-3 md:p-4 shadow-2xl transition-all duration-500 group-hover:shadow-3xl group-hover:scale-[1.02]">
                  <div className="bg-black rounded-lg overflow-hidden aspect-video relative">
                    {/* Image */}
                    <img
                      src={activeButtonData?.image}
                      alt={activeButtonData?.label}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    {/* Overlay with category info */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-white transition-all duration-300 group-hover:translate-y-[-2px]">
                      <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                        <div className="text-white animate-pulse">
                          {activeButtonData?.icon}
                        </div>
                        <span className="font-semibold text-xs sm:text-sm md:text-base lg:text-lg">{activeButtonData?.label}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Status bar */}
                  <div className="flex items-center gap-1 sm:gap-2 mt-2">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
                
                {/* Laptop Base */}
                <div className="bg-gray-700 h-4 sm:h-6 md:h-8 rounded-b-xl sm:rounded-b-2xl relative transition-all duration-500 group-hover:bg-gray-600">
                  <div className="absolute inset-x-0 top-0.5 sm:top-1 md:top-2 h-0.5 sm:h-1 bg-gray-600 mx-auto w-8 sm:w-12 md:w-16 rounded-full group-hover:bg-gray-500 transition-colors duration-500"></div>
                </div>
                
                {/* Laptop Shadow */}
                <div className="absolute -inset-1 sm:-inset-2 md:-inset-4 bg-black/30 rounded-2xl sm:rounded-3xl blur-xl -z-10 transition-all duration-500 group-hover:blur-2xl group-hover:bg-black/40"></div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full backdrop-blur-md border-2 border-white hidden lg:block animate-float bg-white/10"></div>
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-full border-2 border-white/30 bg-white hidden lg:block animate-bounce"></div>
              <div className="absolute top-1/2 -right-8 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white hidden xl:block animate-ping"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Keep your existing background pattern and custom styles */}
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-5">
        <div className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 border-2 border-white rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 left-3/4 w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-6 h-6 sm:w-10 sm:h-10 md:w-14 md:h-14 lg:w-20 lg:h-20 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(1deg);
          }
          50% {
            transform: translateY(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-1deg);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        /* Custom scrollbar for search results */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }

        .overflow-y-auto::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 3px;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }

        /* Enhanced responsive breakpoints */
        @media (max-width: 640px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }

        @media (max-width: 480px) {
          .grid {
            gap: 1rem;
          }
          
          .text-3xl {
            font-size: 1.875rem;
          }
        }

        /* Ultra-wide screen optimizations */
        @media (min-width: 1536px) {
          .container {
            max-width: 1400px;
          }
        }

        /* High DPI displays */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .backdrop-blur-sm {
            backdrop-filter: blur(8px);
          }
          
          .backdrop-blur-md {
            backdrop-filter: blur(16px);
          }
          
          .backdrop-blur-lg {
            backdrop-filter: blur(24px);
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;









// 'use client';

// import React, { useState, useEffect, useRef } from 'react';
// import { useSearch } from '@/lib/hooks/useSearch';
// import { Topic } from '@/lib/meilisearch/indexes';
// import { useRouter } from 'next/navigation';
 
// const HeroSection = () => {
//   const router = useRouter();
//   const [activeButton, setActiveButton] = useState('embedded');
//   const [showResults, setShowResults] = useState(false);
//   const [currentBgIndex, setCurrentBgIndex] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
  
//   const sectionRef = useRef(null);
//   const leftContentRef = useRef(null);
//   const rightContentRef = useRef(null);
//   const techButtonsRef = useRef(null);


  
  
//   const {
//     query,
//     setQuery,
//     results,
//     isSearching,
//   } = useSearch();

//   // Background carousel images
//   const backgroundImages = [
//     '/images/md1.jpg', 
//     '/images/md3.jpg', 
//     '/images/team7.jpg',
//     '/images/team8.jpg'
//   ];


 

//   // Handle page load animation
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsLoaded(true);
//     }, 100);
//     return () => clearTimeout(timer);
//   }, []);

//   // Intersection Observer for scroll animations
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsVisible(entry.isIntersecting);
//       },
//       {
//         threshold: 0.1,
//         rootMargin: '-50px 0px'
//       }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   // Auto-change background images every 5 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentBgIndex((prevIndex) => 
//         (prevIndex + 1) % backgroundImages.length
//       );
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [backgroundImages.length]);

//   // Color definitions - Dark theme
//   const colors = {
//     primary: '#FFFFFF',
//     secondary: '#E5E7EB',
//     accent: '#FFAA00',
//     dark: '#1F2937',
//     darker: '#111827',
//     overlay: 'rgba(0, 0, 0, 0.7)',
//   };

//   // Custom SVG Icons
//   const EmbeddedIcon = () => (
//     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth={2} />
//       <circle cx="8" cy="10" r="2" strokeWidth={2} />
//       <circle cx="16" cy="10" r="2" strokeWidth={2} />
//     </svg>
//   );

//   const SoftwareIcon = () => (
//     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <polyline points="16,18 22,12 16,6" strokeWidth={2} />
//       <polyline points="8,6 2,12 8,18" strokeWidth={2} />
//     </svg>
//   );

//   const MachineLearningIcon = () => (
//     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
//     </svg>
//   );

//   const RoboticIcon = () => (
//     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <rect width="18" height="10" x="3" y="11" rx="2" strokeWidth={2} />
//       <circle cx="12" cy="5" r="2" strokeWidth={2} />
//       <path d="m12 7v4" strokeWidth={2} />
//       <line x1="8" x2="8" y1="16" y2="16" strokeWidth={2} />
//       <line x1="16" x2="16" y1="16" y2="16" strokeWidth={2} />
//     </svg>
//   );

//   const SearchIcon = () => (
//     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//       <circle cx="11" cy="11" r="8" strokeWidth={2} />
//       <path d="m21 21-4.35-4.35" strokeWidth={2} />
//     </svg>
//   );

//   const ClearIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//     </svg>
//   );

//   // Button configurations
//   const buttons = [
//     {
//       id: 'embedded',
//       label: 'Embedded Technology',
//       icon: <EmbeddedIcon />,
//       image: '/images/i1.jpg'
//     },
//     {
//       id: 'software',
//       label: 'Software',
//       icon: <SoftwareIcon />,
//       image: '/images/i3.jpeg'
//     },
//     {
//       id: 'machine-learning',
//       label: 'Machine Learning',
//       icon: <MachineLearningIcon />,
//       image: '/images/i4.jpg'
//     },
//     {
//       id: 'robotic',
//       label: 'Robotic',
//       icon: <RoboticIcon />,
//       image: '/images/i2.jpg'
//     }
//   ];

//   const activeButtonData = buttons.find(btn => btn.id === activeButton);

//   const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setQuery(e.target.value);
//     setShowResults(e.target.value.length > 0);
//   };

//   const clearSearch = () => {
//     setQuery('');
//     setShowResults(false);
//   };

//   const handleViewTopic = (topicId: string) => {
//     router.push(`/topics/${topicId}`);
//   };

//   // Animation styles
//   const leftContentStyle = {
//     transform: isLoaded && isVisible 
//       ? 'translateX(0) translateY(0)' 
//       : 'translateX(-100px) translateY(20px)',
//     opacity: isLoaded && isVisible ? 1 : 0,
//     transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
//   };

//   const rightContentStyle = {
//     transform: isLoaded && isVisible 
//       ? 'translateX(0) translateY(0)' 
//       : 'translateX(100px) translateY(20px)',
//     opacity: isLoaded && isVisible ? 1 : 0,
//     transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s',
//   };

//   return (
//     <div 
//       ref={sectionRef}
//       className="min-h-screen relative overflow-hidden px-2 pt-10" 
//       style={{ 
//         fontFamily: 'Poppins, sans-serif'
//       }}
//     >
//       {/* Carousel Background */}
//       <div className="absolute inset-0">
//         {backgroundImages.map((image, index) => (
//           <div
//             key={index}
//             className={`absolute inset-0 transition-opacity duration-1000 ${
//               index === currentBgIndex ? 'opacity-100' : 'opacity-0'
//             }`}
//             style={{
//               backgroundImage: `url(${image})`,
//               backgroundSize: 'cover',
//               backgroundPosition: 'center',
//               backgroundRepeat: 'no-repeat',
//             }}
//           />
//         ))}
//         {/* Dark overlay */}
//         <div 
//           className="absolute inset-0" 
//           style={{ backgroundColor: colors.overlay }}
//         />
//       </div>

//       {/* Carousel Indicators */}
//       <div className="absolute top-4 right-4 sm:top-165 sm:right-90 z-20 flex space-x-2">
//         {backgroundImages.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrentBgIndex(index)}
//             className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
//               index === currentBgIndex 
//                 ? 'bg-yellow-500 scale-125' 
//                 : 'bg-white/50 hover:bg-white/70'
//             }`}
//           />
//         ))}
//       </div>

//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-4 py-8 lg:py-16">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-screen lg:min-h-[80vh]">
          
//           {/* Left Side Content */}
//           <div 
//             ref={leftContentRef}
//             className="space-y-6 sm:space-y-8 order-2 lg:order-1"
//             style={leftContentStyle}
//           >
//             {/* Title and Description */}
//             <div className="space-y-4 sm:space-y-6">
//               <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white">
//                 Matt{' '}
//                 <span className="bg-black  bg-clip-text text-transparent">
//                   Projects
//                 </span>
//               </h1>
//               <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed max-w-lg text-gray-200">
//                 Transforming businesses through cutting-edge technology solutions. 
//                 From IoT innovations to AI-powered applications, we deliver excellence in every project.
//               </p>
//             </div>

//             {/* Search Bar Container */}
//             <div className="relative max-w-md lg:max-w-lg">
//               <div className="relative flex items-center">
//                 <input
//                   type="text"
//                   value={query}
//                   onChange={handleSearchChange}
//                   onFocus={() => query.length > 0 && setShowResults(true)}
//                   placeholder="Search topics..."
//                   className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-5 pr-12 rounded-full border-2 focus:outline-none transition-all duration-300 bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 text-sm sm:text-base lg:text-lg hover:bg-white/15 focus:bg-white/20"
//                   style={{ 
//                     borderColor: 'white',
//                     boxShadow: '0 4px 20px rgba(217, 119, 6, 0.3)'
//                   }}
//                 />
//                 <div className="absolute right-3 flex items-center">
//                   {query && (
//                     <button
//                       onClick={clearSearch}
//                       className="p-1 mr-1 text-gray-300 hover:text-white transition-colors duration-300 hover:scale-110"
//                       title="Clear search"
//                     >
//                       <ClearIcon />
//                     </button>
//                   )}
//                   <button 
//                     className="p-2 lg:p-3 rounded-full transition-all duration-300 bg-white hover:scale-110 hover:shadow-lg"
//                     title="Search"
//                   >
//                     <SearchIcon />
//                   </button>
//                 </div>
//               </div>
              
//               {isSearching && (
//                 <div className="absolute left-0 right-0 mt-2 text-center">
//                   <span className="inline-block px-3 py-1 text-sm rounded-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-white animate-pulse">
//                     Searching...
//                   </span> 
//                 </div>
//               )}

//               {/* Search Results Dropdown */}
//               {showResults && (
//                 <div className="absolute z-50 mt-2 w-full bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-600 backdrop-blur-lg animate-fadeIn"
//                   style={{ maxHeight: '60vh', overflowY: 'auto' }}>
//                   <div className="p-4 border-b border-gray-600 bg-gray-900/50 sticky top-0">
//                     <div className="flex justify-between items-center">
//                       <h4 className="font-medium text-white">Search Results</h4>
//                       <button
//                         onClick={() => setShowResults(false)}
//                         className="p-1 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-700"
//                         title="Close search results"
//                       >
//                         <ClearIcon />
//                       </button>
//                     </div>
//                   </div>

//                   {isSearching ? (
//                     <div className="flex justify-center items-center p-8">
//                       <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
//                     </div>
//                   ) : results.length > 0 ? (
//                     <div className="divide-y divide-gray-600">
//                       {results.map((topic: Topic) => {
//                         const techArray = Array.isArray(topic.technology)
//                           ? topic.technology
//                           : topic.technology
//                             ? [topic.technology]
//                             : [];

//                         return (
//                           <div key={topic.id} className="p-4 hover:bg-gray-700/50 transition-colors duration-200 cursor-pointer">
//                             <div className="flex justify-between items-start gap-3">
//                               <div 
//                                 className="flex-1 min-w-0"
//                                 onClick={() => handleViewTopic(topic.id)}
//                               >
//                                 <h3 className="font-medium text-white mb-2 leading-tight">{topic.title}</h3>
//                                 <p className="text-sm text-gray-300 line-clamp-2">{topic.description}</p>
//                                 <div className="flex flex-wrap gap-1 mt-2">
//                                   {techArray.slice(0, 3).map(tech => (
//                                     <span key={tech} className="bg-gray-700 text-xs px-2 py-1 rounded-full text-gray-300">
//                                       {tech}
//                                     </span>
//                                   ))}
//                                   {techArray.length > 3 && (
//                                     <span className="text-xs text-gray-400 px-2 py-1">
//                                       +{techArray.length - 3} more
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                               <button 
//                                 onClick={() => handleViewTopic(topic.id)}
//                                 className="px-3 py-1.5 sm:px-4 sm:py-2 text-white text-sm rounded-lg hover:opacity-90 transition-all duration-200 whitespace-nowrap shadow-sm bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 hover:scale-105"
//                                 title="View topic details"
//                               >
//                                 View
//                               </button>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   ) : (
//                     <div className="p-6 text-center text-gray-400">
//                       <div className="mb-2 flex justify-center">
//                         <SearchIcon />
//                       </div>
//                       <p>No topics found matching "{query}"</p>
//                       <p className="text-sm mt-1">Try different keywords or browse our technologies below.</p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* Technology Buttons */}
//             <div 
//               ref={techButtonsRef}
//               className="space-y-3 sm:space-y-4"
//               style={{
//                 transform: isLoaded && isVisible 
//                   ? 'translateY(0)' 
//                   : 'translateY(30px)',
//                 opacity: isLoaded && isVisible ? 1 : 0,
//                 transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s',
//               }}
//             >
//               <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-2 sm:mb-4 text-white">Our Technologies</h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
//                 {buttons.map((button, index) => (
//                   <button
//                     key={button.id}
//                     onClick={() => setActiveButton(button.id)}
//                     className={`group flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 lg:px-8 lg:py-5 rounded-xl font-medium transition-all duration-500 text-left backdrop-blur-sm text-sm sm:text-base lg:text-lg hover:scale-105 transform-gpu ${
//                       activeButton === button.id
//                         ? 'bg-white/20 shadow-lg scale-[1.02] border-2 border-white animate-float'
//                         : 'bg-white/10 hover:bg-white/15 border-2 border-transparent hover:border-white/20'
//                     }`}
//                     style={{
//                       color: colors.primary,
//                       boxShadow: activeButton === button.id ? '0 8px 25px rgba(234, 179, 8, 0.3)' : 'none',
//                       animationDelay: `${index * 0.1}s`,
//                       transform: isLoaded && isVisible 
//                         ? 'translateX(0) translateY(0)' 
//                         : 'translateX(-20px) translateY(10px)',
//                       opacity: isLoaded && isVisible ? 1 : 0,
//                       transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${0.6 + index * 0.1}s, transform 0.3s ease-in-out`,
//                     }}
//                   >
//                     <div className={`flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${
//                       activeButton === button.id ? 'text-yellow-500' : 'text-white'
//                     }`}>
//                       {button.icon}
//                     </div>
//                     <span className="group-hover:translate-x-1 transition-transform duration-300">
//                       {button.label}
//                     </span>
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Laptop Mockup with Image */}
//           <div 
//             className="flex justify-center items-center order-1 lg:order-2"
//             style={rightContentStyle}
//           >
//             <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
//               {/* Laptop Frame */}
//               <div className="relative group">
//                 {/* Laptop Screen */}
//                 <div className="bg-gray-800 rounded-t-xl sm:rounded-t-2xl p-2 sm:p-3 md:p-4 shadow-2xl transition-all duration-500 group-hover:shadow-3xl group-hover:scale-[1.02]">
//                   <div className="bg-black rounded-lg overflow-hidden aspect-video relative">
//                     {/* Image */}
//                     <img
//                       src={activeButtonData?.image}
//                       alt={activeButtonData?.label}
//                       className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
//                     />
//                     {/* Overlay with category info */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
//                     <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 text-white transition-all duration-300 group-hover:translate-y-[-2px]">
//                       <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
//                         <div className="text-white animate-pulse">
//                           {activeButtonData?.icon}
//                         </div>
//                         <span className="font-semibold text-xs sm:text-sm md:text-base lg:text-lg">{activeButtonData?.label}</span>
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Status bar */}
//                   <div className="flex items-center gap-1 sm:gap-2 mt-2">
//                     <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full animate-pulse"></div>
//                     <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
//                     <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
//                   </div>
//                 </div>
                
//                 {/* Laptop Base */}
//                 <div className="bg-gray-700 h-4 sm:h-6 md:h-8 rounded-b-xl sm:rounded-b-2xl relative transition-all duration-500 group-hover:bg-gray-600">
//                   <div className="absolute inset-x-0 top-0.5 sm:top-1 md:top-2 h-0.5 sm:h-1 bg-gray-600 mx-auto w-8 sm:w-12 md:w-16 rounded-full group-hover:bg-gray-500 transition-colors duration-500"></div>
//                 </div>
                
//                 {/* Laptop Shadow */}
//                 <div className="absolute -inset-1 sm:-inset-2 md:-inset-4 bg-black/30 rounded-2xl sm:rounded-3xl blur-xl -z-10 transition-all duration-500 group-hover:blur-2xl group-hover:bg-black/40"></div>
//               </div>
              
//               {/* Floating Elements */}
//               <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full backdrop-blur-md border-2 border-white hidden lg:block animate-float bg-white/10"></div>
//               <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 rounded-full border-2 border-white/30 bg-white hidden lg:block animate-bounce"></div>
//               <div className="absolute top-1/2 -right-8 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 rounded-full bg-white hidden xl:block animate-ping"></div>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-20 pointer-events-none z-5">
//         <div className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 border-2 border-white rounded-full animate-pulse"></div>
//         <div className="absolute top-3/4 left-3/4 w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
//         <div className="absolute top-1/2 left-1/6 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-24 lg:h-24 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
//         <div className="absolute top-1/3 right-1/4 w-6 h-6 sm:w-10 sm:h-10 md:w-14 md:h-14 lg:w-20 lg:h-20 border-2 border-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
//       </div>

//       {/* Custom CSS for animations */}
//       <style jsx>{`
//         @keyframes float {
//           0%, 100% {
//             transform: translateY(0px) rotate(0deg);
//           }
//           25% {
//             transform: translateY(-10px) rotate(1deg);
//           }
//           50% {
//             transform: translateY(-20px) rotate(0deg);
//           }
//           75% {
//             transform: translateY(-10px) rotate(-1deg);
//           }
//         }

//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(-10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }

//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out;
//         }

//         /* Custom scrollbar for search results */
//         .overflow-y-auto::-webkit-scrollbar {
//           width: 6px;
//         }

//         .overflow-y-auto::-webkit-scrollbar-track {
//           background: rgba(0, 0, 0, 0.1);
//           border-radius: 3px;
//         }

//         .overflow-y-auto::-webkit-scrollbar-thumb {
//           background: rgba(255, 255, 255, 0.3);
//           border-radius: 3px;
//         }

//         .overflow-y-auto::-webkit-scrollbar-thumb:hover {
//           background: rgba(255, 255, 255, 0.5);
//         }

//         /* Enhanced responsive breakpoints */
//         @media (max-width: 640px) {
//           .container {
//             padding-left: 1rem;
//             padding-right: 1rem;
//           }
//         }

//         @media (max-width: 480px) {
//           .grid {
//             gap: 1rem;
//           }
          
//           .text-3xl {
//             font-size: 1.875rem;
//           }
//         }

//         /* Ultra-wide screen optimizations */
//         @media (min-width: 1536px) {
//           .container {
//             max-width: 1400px;
//           }
//         }

//         /* High DPI displays */
//         @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
//           .backdrop-blur-sm {
//             backdrop-filter: blur(8px);
//           }
          
//           .backdrop-blur-md {
//             backdrop-filter: blur(16px);
//           }
          
//           .backdrop-blur-lg {
//             backdrop-filter: blur(24px);
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default HeroSection;