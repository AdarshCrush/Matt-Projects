// "use client";

// import React, { useState } from 'react';

// // Sparkles icon component (static)
// const Sparkles: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
//   <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M12 2l1.09 3.41c.14.44.52.76.98.82l3.58.52-2.59 2.53c-.35.34-.51.84-.43 1.33l.61 3.57-3.21-1.69a1.003 1.003 0 00-.93 0l-3.21 1.69.61-3.57c.08-.49-.08-.99-.43-1.33L2.35 6.75l3.58-.52c.46-.06.84-.38.98-.82L12 2zm0 13c.55 0 1 .45 1 1v6a1 1 0 11-2 0v-6c0-.55.45-1 1-1zm7-2c.55 0 1 .45 1 1v2a1 1 0 11-2 0v-2c0-.55.45-1 1-1zm-14 0c.55 0 1 .45 1 1v2a1 1 0 11-2 0v-2c0-.55.45-1 1-1z"/>
//   </svg>
// );

// interface ImageItem {
//   id: number;
//   src: string;
//   title: string;
//   shortTitle: string;
//   description: string;
// }

// const ImageGallery: React.FC = () => {
//   const [activeIndex, setActiveIndex] = useState<number>(0);
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

//   const images: ImageItem[] = [
//     {
//       id: 1,
//       src: '/images/1731560790962.jpg',
//       title: 'MATT',
//       shortTitle: 'M',
//       description: 'Advanced Technology Solutions'
//     },
//     {
//       id: 2,
//       src: '/images/team1.jpg',
//       title: 'MACHINE LEARNING',
//       shortTitle: 'M',
//       description: 'AI-Powered Innovation'
//     },
//     {
//       id: 3,
//       src: '/images/team2.jpg',
//       title: 'HARDWARE',
//       shortTitle: 'A',
//       description: 'Cutting-Edge Components'
//     },
//     {
//       id: 4,
//       src: '/images/team4.jpg',
//       title: 'SOFTWARE',
//       shortTitle: 'T',
//       description: 'Premium Applications'
//     },
//     {
//       id: 5,
//       src: '/images/team5.jpg',
//       title: 'MATLAB',
//       shortTitle: 'T',
//       description: 'Mathematical Computing'
//     }
//   ];

//   const handleMouseEnter = (index: number) => {
//     setActiveIndex(index);
//     setHoveredIndex(index);
//   };

//   const handleMouseLeave = () => {
//     setHoveredIndex(null);
//     setActiveIndex(0);
//   };

//   const getImageWidth = (index: number) => {
//     if (activeIndex === index) {
//       return 'flex-[5] sm:flex-[4] md:flex-[5] lg:flex-[6]';
//     }
//     return 'flex-[1]';
//   };

//   const getImageOpacity = (index: number) => {
//     if (activeIndex === index || hoveredIndex === index) {
//       return 'opacity-100';
//     }
//     return 'opacity-85';
//   };

//   return (
//     <div className="min-h-screen bg-[#f4f4f0]">
//       {/* Header section */}
//       <div className="relative bg-[#f4f4f0]">
//         <div className="absolute inset-0 bg-gradient-to-r from-[#d6ad60]/5 via-transparent to-[#b68d40]/5"></div>
        
//         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 xl:py-20">
//           <div className="text-center space-y-6">
//             {/* Main Heading */}
//              <div className="space-y-4">
//               <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-tight tracking-tight">
//                 <span className="block sm:inline">Interactive</span>{' '}
//                 <span className="block sm:inline bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 bg-clip-text text-transparent">
//                   Showcase
//                 </span>
//               </h1>

//               {/* Decorative Underline */}
//               <div className="flex justify-center pt-2">
//                 <div className="h-1.5 w-24 sm:w-32 md:w-40 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full shadow-sm"></div>
//               </div>
//             </div>
              
//               {/* Sparkles decoration */}
//               {/* <div className="flex justify-center items-center space-x-2">
//                 <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#d6ad60]" />
//                 <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-[#b68d40]" />
//                 <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#d6ad60]" />
//               </div> */}

//             {/* Subtitle */}
//             <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 font-medium max-w-4xl mx-auto leading-relaxed">
//               Discover premium solutions across multiple domains with cutting-edge technology
//             </p>

//             {/* Enhanced Divider */}
//             {/* <div className="flex justify-center pt-4">
//               <div className="relative">
//                 <div className="h-1 w-32 sm:w-40 md:w-48 bg-gradient-to-r from-[#d6ad60] to-[#b68d40] rounded-full"></div>
//                 <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#d6ad60] rounded-full shadow-lg"></div>
//               </div>
//             </div> */}
//           </div>
//         </div>
//       </div>

//       {/* Main Gallery Container */}
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
//         <div className="w-full max-w-7xl mx-auto">
//           {/* Gallery */}
//           <div className="flex gap-1 sm:gap-2 md:gap-3 lg:gap-4 h-72 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[36rem] overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl border border-gray-200">
//             {images.map((image, index) => (
//               <div
//                 key={image.id}
//                 className={`relative cursor-pointer transition-all duration-700 ease-in-out ${getImageWidth(index)} min-w-8 sm:min-w-12 md:min-w-16 lg:min-w-20 group`}
//                 onMouseEnter={() => handleMouseEnter(index)}
//                 onMouseLeave={handleMouseLeave}
//               >
//                 {/* Background fallback */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 z-0"></div>
                
//                 {/* Main image */}
//                 <img
//                   src={image.src}
//                   alt={image.title}
//                   className={`w-full h-full object-cover transition-all duration-700 ease-in-out relative z-10 ${getImageOpacity(index)} group-hover:scale-105`}
//                   loading="lazy"
//                   onError={(e) => {
//                     const target = e.currentTarget;
//                     target.style.backgroundColor = '#1f2937';
//                     target.style.display = 'flex';
//                     target.style.alignItems = 'center';
//                     target.style.justifyContent = 'center';
//                     target.innerHTML = `<div style="color: #9ca3af; font-size: 14px; text-align: center; padding: 16px; font-weight: 500;">Image not found</div>`;
//                   }}
//                 />
                
//                 {/* Gradient overlay */}
//                 <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-20 transition-all duration-700 ${
//                   (activeIndex === index || hoveredIndex === index) ? 'opacity-100' : 'opacity-40'
//                 }`}></div>
                
//                 {/* Top label */}
//                 <div className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-4 md:left-4 lg:top-6 lg:left-6 z-30">
//                   <div className={`bg-gradient-to-r from-[#d6ad60] to-[#b68d40] text-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-5 lg:py-2.5 rounded-lg sm:rounded-xl shadow-lg transition-all duration-500 ${
//                     activeIndex === index ? 'opacity-100 scale-100' : 'opacity-90 scale-95'
//                   }`}>
//                     <span className={`font-bold transition-all duration-500 ${
//                       activeIndex === index 
//                         ? 'text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl' 
//                         : 'text-xs sm:text-sm md:text-base'
//                     }`}>
//                       {activeIndex === index ? image.title : image.shortTitle}
//                     </span>
//                   </div>
//                 </div>
                
//                 {/* Bottom content - only visible when active */}
//                 <div className={`absolute bottom-0 left-0 right-0 z-30 p-3 sm:p-4 md:p-5 lg:p-6 transition-all duration-700 ${
//                   activeIndex === index ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
//                 }`}>
//                   <div className="text-white space-y-2">
//                     <h3 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold">
//                       {image.title}
//                     </h3>
//                     <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 font-medium">
//                       {image.description}
//                     </p>
//                   </div>
//                 </div>
                
//                 {/* Hover effect overlay */}
//                 <div className={`absolute inset-0 z-25 transition-all duration-500 ${
//                   hoveredIndex === index && activeIndex !== index
//                     ? 'bg-[#d6ad60] bg-opacity-10'
//                     : 'bg-transparent'
//                 }`}></div>
                
//                 {/* Active indicator bar */}
//                 <div className={`absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 md:h-2 transition-all duration-500 ${
//                   activeIndex === index ? 'bg-gradient-to-r from-[#d6ad60] to-[#b68d40]' : 'bg-transparent'
//                 }`}></div>
                
//                 {/* Side accent for active item */}
//                 <div className={`absolute top-0 left-0 w-1 sm:w-1.5 md:w-2 h-full transition-all duration-500 ${
//                   activeIndex === index ? 'bg-gradient-to-b from-[#d6ad60] to-[#b68d40]' : 'bg-transparent'
//                 }`}></div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Footer section */}
//       {/* <div className="bg-gradient-to-r from-gray-50 to-white py-8 lg:py-12">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <p className="text-sm sm:text-base md:text-lg text-gray-600 font-medium">
//               Hover over each section to explore our comprehensive solutions
//             </p>
//           </div>
//         </div>
//       </div> */}
//     </div>
//   );
// };

// export default ImageGallery;

"use client"

import type React from "react"
import { useState } from "react"

// Professional arrow icon component
const ArrowRight: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

interface ImageItem {
  id: number
  src: string
  title: string
  shortTitle: string
  description: string
}

const ProfessionalImageGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const images: ImageItem[] = [
    {
      id: 1,
      src: "/images/hardware-3.jpg",
      title: "TECHNOLOGY",
      shortTitle: "T",
      description: "Advanced Technology Solutions",
    },
    {
      id: 2,
      src: "/images/hardware-11.jpg",
      title: "MACHINE LEARNING",
      shortTitle: "ML",
      description: "AI-Powered Innovation",
    },
    {
      id: 3,
      src: "/images/hardware-9.jpg",
      title: "HARDWARE",
      shortTitle: "HW",
      description: "Cutting-Edge Components",
    },
    {
      id: 4,
      src: "/images/hardware-6.jpg",
      title: "SOFTWARE",
      shortTitle: "SW",
      description: "Premium Applications",
    },
    {
      id: 5,
      src: "/images/1706881619305.jpeg",
      title: "ANALYTICS",
      shortTitle: "AN",
      description: "Mathematical Computing",
    },
  ]

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index)
    setHoveredIndex(index)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setActiveIndex(0)
  }

  const getImageWidth = (index: number) => {
    if (activeIndex === index) {
      return "flex-[5] sm:flex-[4] md:flex-[5] lg:flex-[6]"
    }
    return "flex-[1]"
  }

  const getImageOpacity = (index: number) => {
    if (activeIndex === index || hoveredIndex === index) {
      return "opacity-100"
    }
    return "opacity-75"
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Professional Header Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 leading-tight tracking-tight">
                Professional
                <span className="block font-bold text-black mt-2">Solutions</span>
              </h1>

              {/* Minimalist Underline */}
              <div className="flex justify-center">
                <div className="h-px w-24 sm:w-32 md:w-40 bg-black"></div>
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
              Discover premium solutions across multiple domains with cutting-edge technology
            </p>
          </div>
        </div>
      </div>

      {/* Main Gallery Container */}
      <div className="bg-gray-50 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-7xl mx-auto">
            {/* Gallery */}
            <div className="flex gap-2 sm:gap-3 md:gap-4 lg:gap-6 h-80 sm:h-96 md:h-[28rem] lg:h-[32rem] xl:h-[40rem] overflow-hidden bg-white rounded-none shadow-2xl border border-gray-200">
              {images.map((image, index) => (
                <div
                  key={image.id}
                  className={`relative cursor-pointer transition-all duration-700 ease-in-out ${getImageWidth(index)} min-w-12 sm:min-w-16 md:min-w-20 lg:min-w-24 group`}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Background fallback */}
                  <div className="absolute inset-0 bg-gray-900 z-0"></div>

                  {/* Main image with black and white filter */}
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.title}
                    className={`w-full h-full object-cover transition-all duration-700 ease-in-out relative z-10 ${getImageOpacity(index)} group-hover:scale-105 grayscale ${
                      activeIndex === index ? "grayscale-0" : "grayscale"
                    }`}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.currentTarget
                      target.style.backgroundColor = "#111827"
                      target.style.display = "flex"
                      target.style.alignItems = "center"
                      target.style.justifyContent = "center"
                      target.innerHTML = `<div style="color: #9ca3af; font-size: 14px; text-align: center; padding: 16px; font-weight: 400;">Image not found</div>`
                    }}
                  />

                  {/* Professional overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20 transition-all duration-700 ${
                      activeIndex === index || hoveredIndex === index ? "opacity-100" : "opacity-60"
                    }`}
                  ></div>

                  {/* Top professional label */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 z-30">
                    <div
                      className={`bg-white text-black px-3 py-2 sm:px-4 sm:py-2.5 md:px-6 md:py-3 lg:px-8 lg:py-4 transition-all duration-500 ${
                        activeIndex === index ? "opacity-100 scale-100" : "opacity-95 scale-95"
                      }`}
                    >
                      <span
                        className={`font-medium transition-all duration-500 ${
                          activeIndex === index
                            ? "text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl"
                            : "text-xs sm:text-sm md:text-base"
                        }`}
                      >
                        {activeIndex === index ? image.title : image.shortTitle}
                      </span>
                    </div>
                  </div>

                  {/* Bottom content - professional styling */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 z-30 p-4 sm:p-6 md:p-8 lg:p-10 transition-all duration-700 ${
                      activeIndex === index
                        ? "opacity-100 transform translate-y-0"
                        : "opacity-0 transform translate-y-6"
                    }`}
                  >
                    <div className="text-white space-y-3 sm:space-y-4">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light">
                          {image.title}
                        </h3>
                        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
                      </div>
                      <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 font-light leading-relaxed">
                        {image.description}
                      </p>
                    </div>
                  </div>

                  {/* Professional hover effect */}
                  <div
                    className={`absolute inset-0 z-25 transition-all duration-500 ${
                      hoveredIndex === index && activeIndex !== index ? "bg-white bg-opacity-5" : "bg-transparent"
                    }`}
                  ></div>

                  {/* Active indicator - clean line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 md:h-2 transition-all duration-500 ${
                      activeIndex === index ? "bg-white" : "bg-transparent"
                    }`}
                  ></div>

                  {/* Side accent for active item */}
                  <div
                    className={`absolute top-0 left-0 w-1 sm:w-1.5 md:w-2 h-full transition-all duration-500 ${
                      activeIndex === index ? "bg-white" : "bg-transparent"
                    }`}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Professional Footer Section */}
      <div className="bg-white py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-light leading-relaxed">
              Explore our comprehensive portfolio of professional solutions
            </p>
            <div className="mt-6 flex justify-center">
              <div className="h-px w-16 bg-gray-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfessionalImageGallery
