// "use client"
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'next/navigation'
// import { ChevronLeft, ChevronRight, MessageCircle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

// interface ProductImage {
//   id: number;
//   src: string;
//   alt: string;
// }

// const SmartWatchProductPage: React.FC = () => {
//   const params = useParams<{ id: string }>();
//   const id = params.id;

//   const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
//   const [isLoaded, setIsLoaded] = useState<boolean>(false);
//   const [isExpanded, setIsExpanded] = useState<boolean>(false);
//   const [topic, setTopic] = useState<any>(null);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [error, setError] = useState<string | null>(null);

//   // Mock product images - in real implementation, these would be actual product images
//   const productImages: ProductImage[] = [
//     { id: 1, src: "/images/routing-img.jpeg", alt: "Embedded System Main View" },
//     // { id: 2, src: "/images/ebeddedsystemno2.jpg", alt: "Smart Watch Fitness View" },
//     // { id: 3, src: "/images/embeddedsystemno3.jpg", alt: "Smart Watch Notifications" }
//   ];

//   useEffect(() => {
//     setIsLoaded(true);
//   }, []);

//   useEffect(() => {
//     const fetchTopic = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const res = await fetch(`/api/routingpage/${id}`);
//         if (!res.ok) throw new Error('Topic not found');
//         const data = await res.json();
//         setTopic(data);
//       } catch (err) {
//         setError('Failed to load topic');
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (id) fetchTopic();
//   }, [id]);

//   console.log("Topic data:", topic);

//   const nextImage = (): void => {
//     setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
//   };

//   const prevImage = (): void => {
//     setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
//   };

//   const goToImage = (index: number): void => {
//     setCurrentImageIndex(index);
//   };

//   const toggleReadMore = (): void => {
//     setIsExpanded(!isExpanded);
//   };

//   return (
//     <div className="min-h-screen bg-#f5f1eb from-slate-900 via-slate-800 to-slate-900">
//       {loading && <div className="text-center py-8">Loading...</div>}
//       {error && <div className="text-center text-red-500 py-8">{error}</div>}
//       {!loading && !error && topic && (
//         <>
//           {/* Header */}
//           <header className="flex justify-between items-center p-4 lg:p-6">
//             <div className="flex items-center space-x-2">
//               <span className="text-white text-sm font-medium bg-slate-700 px-3 py-1 rounded-full">
//                 {topic.status === 'published' ? 'Published' : topic.status}
//               </span>
//             </div>
//             <div>
//               <span className="text-slate-300 text-sm bg-slate-700 px-3 py-1 rounded-full">
//                 {topic.technology && topic.technology.length > 0
//                   ? topic.technology.join(', ')
//                   : 'No Technology'}
//               </span>
//             </div>
//           </header>

//           {/* Main Content */}
//           <div className="container mx-auto px-4 lg:px-6 pb-8">
//             <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
//               {/* Product Image Section */}
//               <div className={`relative transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//                 <div className="relative aspect-[4/3] bg-[#F5F1EB] rounded-2xl overflow-hidden shadow-2xl">
//                   {/* Navigation Arrows */}
//                   {/* <button
//                     onClick={prevImage}
//                     className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
//                     aria-label="Previous image"
//                   >
//                     <ChevronLeft size={24} />
//                   </button>
                  
//                   <button
//                     onClick={nextImage}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-backdrop-blur-sm hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
//                     aria-label="Next image"
//                   >
//                     <ChevronRight size={24} />
//                   </button> */}

//                   {/* Product Image */}
//                   <div className="w-full h-full flex items-center justify-center p-8">
//                     <img
//                       src={productImages[currentImageIndex].src}
//                       alt={productImages[currentImageIndex].alt}
//                       className="max-w-full max-h-full object-contain transition-all duration-500 hover:scale-105"
//                     />
//                   </div>

//                   {/* Image Indicators */}
//                   <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
//                     {productImages.map((_, index) => (
//                       <button
//                         key={index}
//                         onClick={() => goToImage(index)}
//                         className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                           index === currentImageIndex 
//                             ? 'bg-white scale-110' 
//                             : 'bg-white/40 hover:bg-white/60'
//                         }`}
//                         aria-label={`Go to image ${index + 1}`}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Product Details Section */}
//               <div className={`space-y-6 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//                 {/* Product Title */}
//                 <div>
//                   <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#2C2C2C] mb-4 leading-tight">
//                     {topic.title}
//                   </h1>
//                 </div>

//                 {/* Product Description */}
//                 <div className="space-y-4 text-[#2C2C2C] leading-relaxed">
//                   <p className="text-base lg:text-lg">
//                     {isExpanded ? topic.description : topic.description?.slice(0, 120) + (topic.description?.length > 120 ? '...' : '')}
//                   </p>
//                   {topic.description && topic.description.length > 120 && (
//                     <button
//                       onClick={toggleReadMore}
//                       className="flex items-center space-x-2 text-[#D35400] hover:text-[#A04000] font-medium transition-colors duration-300 text-sm lg:text-base"
//                     >
//                       <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
//                       {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                     </button>
//                   )}
//                 </div>

//                 {/* Buy Button */}
//                 <div className="pt-4">
//                   <button className="w-full bg-[#D35400] hover:bg-[#A04000] text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg text-lg">
//                     Buy Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* Fixed Action Buttons */}
//       <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
//         {/* WhatsApp Button */}
//         <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2">
//           <MessageCircle size={20} />
//           <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
//         </button>

//         {/* Made in Framer Button */}
//         <button className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2">
//           <ExternalLink size={16} />
//           <span className="hidden sm:inline text-xs font-medium">Made in Framer</span>
//         </button>
//       </div>

//       {/* Background Decorative Elements */}
//       <div className="fixed inset-0 pointer-events-none overflow-hidden">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
//       </div>
//     </div>
//   );
// };

// export default SmartWatchProductPage;






"use client"
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation'
import { ChevronLeft, ChevronRight, MessageCircle, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface ProductImage {
  id: number;
  src: string;
  alt: string;
}

const TopicPage: React.FC = () => {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [topic, setTopic] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Default product images
  const defaultImages: ProductImage[] = [
    { id: 1, src: "/images/routing-img.jpeg", alt: "Default Topic Image" },
  ];

  const productImages: ProductImage[] = topic?.imageUrl 
    ? [{ id: 1, src: topic.imageUrl, alt: topic.title }, ...defaultImages]
    : defaultImages;

  useEffect(() => {
    const fetchTopic = async () => {
      try {
        const res = await fetch(`/api/topic/${id}`);
        if (!res.ok) throw new Error('Failed to fetch topic');
        const data = await res.json();
        setTopic(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
        setIsLoaded(true);
      }
    };
    
    if (id) fetchTopic();
  }, [id]);

  // Navigation functions
  const nextImage = (): void => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = (): void => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const goToImage = (index: number): void => {
    setCurrentImageIndex(index);
  };

  const toggleReadMore = (): void => {
    setIsExpanded(!isExpanded);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500 mx-auto"></div>
          <p className="mt-4 text-lg">Loading topic...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-500 p-4 max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-2">Error Loading Topic</h2>
          <p>{error}</p>
          <p className="mt-2 text-sm text-gray-400">Please try again later</p>
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold">Topic Not Found</h2>
          <p className="mt-2">The requested topic could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pt-20">
      {/* Header */}
      <header className="flex justify-between items-center p-4 lg:p-6">
        <div className="flex items-center space-x-2">
          <span className="text-white text-sm font-medium bg-slate-700 px-3 py-1 rounded-full">
            {topic.status === 'published' ? 'Published' : topic.status}
          </span>
        </div>
        <div>
          <span className="text-slate-300 text-sm bg-slate-700 px-3 py-1 rounded-full">
            {topic.technology && topic.technology.length > 0
              ? topic.technology.join(', ')
              : 'No Technology'}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 lg:px-6 pb-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Product Image Section */}
          <div className={`relative transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative aspect-[4/3] bg-[#F5F1EB] rounded-2xl overflow-hidden shadow-2xl">
              {productImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
                    aria-label="Next image"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Product Image */}
              <div className="w-full h-full flex items-center justify-center p-8">
                <img
                  src={productImages[currentImageIndex].src}
                  alt={productImages[currentImageIndex].alt}
                  className="max-w-full max-h-full object-contain transition-all duration-500 hover:scale-105"
                />
              </div>

              {/* Image Indicators */}
              {productImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {productImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-white scale-110' 
                          : 'bg-white/40 hover:bg-white/60'
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Details Section */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Product Title */}
            <div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 leading-tight">
                {topic.title}
              </h1>
            </div>

            {/* Product Description */}
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p className="text-base lg:text-lg">
                {isExpanded ? topic.description : topic.description?.slice(0, 120) + (topic.description?.length > 120 ? '...' : '')}
              </p>
              {topic.description && topic.description.length > 120 && (
                <button
                  onClick={toggleReadMore}
                  className="flex items-center space-x-2 text-yellow-400 hover:text-yellow-300 font-medium transition-colors duration-300 text-sm lg:text-base"
                >
                  <span>{isExpanded ? 'Read Less' : 'Read More'}</span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              )}
            </div>

            {/* Buy Button */}
            <div className="pt-4">
              <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg text-lg">
                View Project Details
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        {/* WhatsApp Button */}
        <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2">
          <MessageCircle size={20} />
          <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
        </button>

        {/* External Link Button */}
        <button className="bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center space-x-2">
          <ExternalLink size={16} />
          <span className="hidden sm:inline text-xs font-medium">View Source</span>
        </button>
      </div>
    </div>
  );
};

export default TopicPage;