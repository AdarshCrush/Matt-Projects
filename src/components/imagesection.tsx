// import React, { useState } from 'react';

// interface ImageItem {
//   id: number;
//   src: string;
//   title: string;
//   shortTitle: string;
// }

// const ImageGallery: React.FC = () => {
//   const [activeIndex, setActiveIndex] = useState<number>(0);

//   const images: ImageItem[] = [
//     {
//       id: 1,
//       src: 'Matt-Ecommerce/public/images/1731560790962.jpg',
//       title: 'Trucks',
//       shortTitle: 'T'
//     },
//     {
//       id: 2,
//       src: '/images/team1.jpg',
//       title: 'Machine Learning',
//       shortTitle: 'M'
//     },
//     {
//       id: 3,
//       src: '/images/team2.jpg',
//       title: 'Hardware',
//       shortTitle: 'A'
//     },
//     {
//       id: 4,
//       src: '/images/team4.jpg',
//       title: 'Software',
//       shortTitle: 'T'
//     },
//     {
//       id: 5,
//       src: '/images/team5.jpg',
//       title: 'Matlab',
//       shortTitle: 'T'
//     }
//   ];

//   const handleMouseEnter = (index: number) => {
//     setActiveIndex(index);
//   };

//   const getImageWidth = (index: number) => {
//     if (activeIndex === index) {
//       return 'flex-[4]'; // Active image takes 4 parts
//     }
//     return 'flex-[1]'; // Compressed images take 1 part each
//   };

//   return (
//     <div className="w-full max-w-7xl mx-auto p-4">
//       <div className="flex gap-1 h-96 overflow-hidden rounded-lg shadow-2xl">
//         {images.map((image, index) => (
//           <div
//             key={image.id}
//             className={`relative cursor-pointer transition-all duration-500 ease-in-out ${getImageWidth(index)} min-w-0`}
//             onMouseEnter={() => handleMouseEnter(index)}
//           >
//             {/* Image */}
//             <img
//               src={image.src}
//               alt={image.title}
//               className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
//             />
            
//             {/* Gradient Overlay */}
//             <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
            
//             {/* Title */}
//             <div className="absolute top-4 left-4 z-10">
//               <div className={`bg-black bg-opacity-70 text-white px-3 py-2 rounded-md transition-all duration-300 ${
//                 activeIndex === index ? 'opacity-100' : 'opacity-90'
//               }`}>
//                 <span className={`font-medium transition-all duration-300 ${
//                   activeIndex === index 
//                     ? 'text-base sm:text-lg' 
//                     : 'text-sm'
//                 }`}>
//                   {activeIndex === index ? image.title : image.shortTitle}
//                 </span>
//               </div>
//             </div>
            
//             {/* Hover Effect Overlay */}
//             <div className={`absolute inset-0 transition-all duration-300 ${
//               activeIndex === index 
//                 ? 'bg-blue-500 bg-opacity-0' 
//                 : 'bg-black bg-opacity-20 hover:bg-opacity-10'
//             }`}></div>
            
//             {/* Bottom border indicator */}
//             <div className={`absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 ${
//               activeIndex === index ? 'bg-blue-500' : 'bg-transparent'
//             }`}></div>
//           </div>
//         ))}
//       </div>
      
//       {/* Mobile responsive styles */}
//       <style jsx>{`
//         @media (max-width: 768px) {
//           .flex-\\[4\\] {
//             flex: 3;
//           }
//           .flex-\\[1\\] {
//             flex: 0.8;
//           }
//         }
        
//         @media (max-width: 480px) {
//           .flex-\\[4\\] {
//             flex: 2.5;
//           }
//           .flex-\\[1\\] {
//             flex: 0.6;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ImageGallery;






"use client";

import React, { useState } from 'react';

interface ImageItem {
  id: number;
  src: string;
  title: string;
  shortTitle: string;
}

const ImageGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images: ImageItem[] = [
    {
      id: 1,
      src: '/images/1731560790962.jpg',
      title: 'MATT',
      shortTitle: 'M'
    },
    {
      id: 2,
      src: '/images/team1.jpg',
      title: 'MACHINE LEARNING',
      shortTitle: 'M.....'
    },
    {
      id: 3,
      src: '/images/team2.jpg',
      title: 'HARDWARE',
      shortTitle: 'A.....'
    },
    {
      id: 4,
      src: '/images/team4.jpg',
      title: 'SOFTWARE',
      shortTitle: 'T.....'
    },
    {
      id: 5,
      src: '/images/team5.jpg',
      title: 'MATLAB',
      shortTitle: 'T.....'
    }
  ];

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    // Reset to first image (index 0) when not hovering
    setActiveIndex(0);
  };

  const getImageWidth = (index: number) => {
    if (activeIndex === index) {
      return 'flex-[5] sm:flex-[4] md:flex-[5]';
    }
    return 'flex-[1]';
  };

  const getImageOpacity = (index: number) => {
    if (activeIndex === index || hoveredIndex === index) {
      return 'opacity-100';
    }
    return 'opacity-70';
  };

  return (
    <div className="w-full max-w-7xl mx-auto sm:p-4 lg:p-6">
      {/* Added title section */}
      <div className="text-left mb-6 sm:mb-8 md:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 dark:text-black">
          Choose what fits your style from our exquisite projects
        </h2>
      </div>
      
      <div className="flex gap-1 sm:gap-2 h-64 sm:h-80 md:h-96 lg:h-[28rem] xl:h-[32rem] overflow-hidden rounded-lg shadow-2xl">
        {images.map((image, index) => (
          <div
            key={image.id}
            className={`relative cursor-pointer transition-all duration-500 ease-in-out ${getImageWidth(index)} min-w-8 sm:min-w-12 md:min-w-16`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="absolute inset-0 bg-black z-0"></div>
            
            <img
              src={image.src}
              alt={image.title}
              className={`w-full h-full object-cover transition-all duration-500 ease-in-out relative z-10 ${getImageOpacity(index)}`}
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.backgroundColor = '#1f2937';
                target.style.display = 'flex';
                target.style.alignItems = 'center';
                target.style.justifyContent = 'center';
                target.innerHTML = `<div style="color: #9ca3af; font-size: 12px; text-align: center; padding: 8px;">Image not found</div>`;
              }}
            />
            
            <div className={`absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 z-20 transition-opacity duration-300 ${
              (activeIndex === index || hoveredIndex === index) ? 'opacity-100' : 'opacity-0'
            }`}></div>
            
            <div className="absolute top-1 left-1 sm:top-2 sm:left-2 md:top-3 md:left-3 lg:top-4 lg:left-4 z-30">
              <div className={`bg-black bg-opacity-70 text-white px-1.5 py-0.5 sm:px-2 sm:py-1 md:px-3 md:py-2 rounded transition-all duration-300 ${
                activeIndex === index ? 'opacity-100' : 'opacity-90'
              }`}>
                <span className={`font-medium transition-all duration-300 ${
                  activeIndex === index 
                    ? 'text-xs sm:text-sm md:text-base lg:text-lg' 
                    : 'text-xs sm:text-sm'
                }`}>
                  {activeIndex === index ? image.title : image.shortTitle}
                </span>
              </div>
            </div>
            
            <div className={`absolute inset-0 transition-all duration-300 z-25 ${
              activeIndex === index 
                ? 'bg-transparent' 
                : hoveredIndex === index
                ? 'bg-black bg-opacity-10'
                : 'bg-transparent'
            }`}></div>
            
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 transition-all duration-300 ${
              activeIndex === index ? 'bg-blue-500' : 'bg-transparent'
            }`}></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;