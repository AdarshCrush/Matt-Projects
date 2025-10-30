// export default function Testimonials() {
//   const testimonials = [
//     {
//       name: "Sarah Johnson",
//       role: "Frequent Customer",
//       content: "The quality of their products is exceptional. I've purchased multiple items and each one has exceeded my expectations.",
//       rating: 5,
//     },
//     {
//       name: "Michael Chen",
//       role: "First-time Buyer",
//       content: "Great customer service and fast shipping. Will definitely shop here again!",
//       rating: 4,
//     },
//     {
//       name: "Emily Rodriguez",
//       role: "Loyal Customer",
//       content: "I love their unique designs. Always get compliments when I use their bags.",
//       rating: 5,
//     },
//   ];

//   return (
//     <section className="mb-16 bg-gray-50 p-12 rounded-lg">
//       <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">What Our Customers Say</h2>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {testimonials.map((testimonial, index) => (
//           <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
//             <div className="flex mb-4">
//               {[...Array(5)].map((_, i) => (
//                 <svg
//                   key={i}
//                   className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                 >
//                   <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                 </svg>
//               ))}
//             </div>
//             <p className="text-gray-600 mb-4 italic">"{testimonial.content}"</p>
//             <div>
//               <p className="font-bold">{testimonial.name}</p>
//               <p className="text-gray-500 text-sm">{testimonial.role}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
"use client"
import React from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Mehwish",
      text: "Compliment interested disorder estimating on stimulate apartments oh.",
      image: "/api/placeholder/80/80",
      accent: "bg-[#B6B09F]"
    },
    {
      id: 2,
      name: "Elizabeth Jeff",
      text: "Dear so sing when in find read of call. As distrusts behaviour abilities defective is.",
      image: "/api/placeholder/80/80",
      accent: "bg-[#EAE4D5]"
    },
    {
      id: 3,
      name: "Emily Thomas",
      text: "Never at water me might. On formed merits hunted unable merely by mr whence or.",
      image: "/api/placeholder/80/80",
      accent: "bg-[#B6B09F]"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Section */}
          <motion.div 
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#000000] leading-tight">
                What Our
                <br />
                Customers Says
              </h1>
            </motion.div>
            
            <motion.p 
              className="text-[#B6B09F] text-base sm:text-lg leading-relaxed max-w-md"
              variants={itemVariants}
            >
              Relation so in confined smallest children unpacked delicate. Why sir end believe uncivil respect. Always get adieus nature day course for common.
            </motion.p>
            
            <motion.button
              className="bg-gradient-to-r from-[#B6B09F] to-[#EAE4D5] text-[#000000] px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-[#EAE4D5] hover:to-[#B6B09F]"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              View More
            </motion.button>
          </motion.div>

          {/* Right Section - Testimonials */}
          <motion.div 
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#EAE4D5] ${
                  index === 1 ? 'ml-4 sm:ml-8 lg:ml-12' : ''
                } ${index === 2 ? 'ml-2 sm:ml-4 lg:ml-6' : ''}`}
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="flex items-start space-x-4">
                  {/* Accent Bar */}
                  <div className={`w-1 h-16 ${testimonial.accent} rounded-full flex-shrink-0`}></div>
                  
                  {/* Profile Image */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-[#F2F2F2] border-2 border-[#EAE4D5]">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[#000000] text-lg mb-2">
                      {testimonial.name}
                    </h3>
                    <p className="text-[#B6B09F] text-sm sm:text-base leading-relaxed">
                      {testimonial.text}
                    </p>
                  </div>
                  
                  {/* Quote Icon */}
                  <div className="flex-shrink-0 ml-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#F2F2F2] rounded-full flex items-center justify-center border border-[#EAE4D5]">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#B6B09F]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;