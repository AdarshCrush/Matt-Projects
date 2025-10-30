// "use client"
// import type React from "react"
// import { useState } from "react"
// import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

// interface Testimonial {
//   id: number
//   name: string
//   role: string
//   company: string
//   content: string
//   rating: number
//   image: string
// }

// const TestimonialsComponent: React.FC = () => {
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isAnimating, setIsAnimating] = useState(false)

//   const testimonials: Testimonial[] = [
//     {
//       id: 1,
//       name: "Alex Smith",
//       role: "Marketing Director",
//       company: "TechFlow Inc.",
//       content:
//         "I purchased a hardware project from This Matt and it exceeded all my expectations. The components were neatly arranged, fully functional, and came with proper documentation and circuit diagrams.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
//     },
//     {
//       id: 2,
//       name: "Emily Parker",
//       role: "CEO",
//       company: "StartupLab",
//       content:
//         "The software project I received from This Matt was absolutely top-notch. The user interface was smooth, the code was clean and well-commented, and everything ran without issues.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1494790108755-2616b69b3ce3?w=150&h=150&fit=crop&crop=face",
//     },
//     {
//       id: 3,
//       name: "Emily Rodriguez",
//       role: "Product Manager",
//       company: "InnovateCorp",
//       content:
//         "Matt is a reliable partner for students and professionals alike — whether it's hardware, software, or AI-based projects, they provide clear guidance and real-world solutions that truly make a difference.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
//     },
//     {
//       id: 4,
//       name: "David Kim",
//       role: "CTO",
//       company: "FutureTech Solutions",
//       content:
//         "This Matt helped me with an AI project that really stood out. It included real-time data analysis and machine learning models that actually worked as described.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
//     },
//   ]

//   const nextTestimonial = () => {
//     if (isAnimating) return
//     setIsAnimating(true)
//     setCurrentIndex((prev) => (prev + 1) % testimonials.length)
//     setTimeout(() => setIsAnimating(false), 500)
//   }

//   const prevTestimonial = () => {
//     if (isAnimating) return
//     setIsAnimating(true)
//     setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
//     setTimeout(() => setIsAnimating(false), 500)
//   }

//   // useEffect(() => {
//   //   const interval = setInterval(nextTestimonial, 6000);
//   //   return () => clearInterval(interval);
//   // }, []);

//   const currentTestimonial = testimonials[currentIndex]

//   return (
//     <div className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-20">
//           <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-semibold mb-8 bg-black text-white">
//             <Star className="w-4 h-4 fill-current" />
//             <span>Client Testimonials</span>
//           </div>

//           <div className="space-y-6">
//             <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black leading-tight">
//               What Our Clients Say
//             </h1>
//             <div className="w-24 h-1 bg-black mx-auto"></div>
//           </div>

//           <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mt-8">
//             Discover how our professional services have helped businesses achieve their goals through innovative
//             solutions and exceptional quality.
//           </p>
//         </div>

//         <div className="space-y-16">
//           {/* Stats Section - Now horizontal */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
//             <div className="text-center p-8 border border-gray-200 hover:border-black transition-colors duration-300">
//               <div className="text-4xl md:text-5xl font-bold text-black mb-2">500+</div>
//               <div className="text-gray-600 font-medium">Happy Clients</div>
//             </div>
//             <div className="text-center p-8 border border-gray-200 hover:border-black transition-colors duration-300">
//               <div className="text-4xl md:text-5xl font-bold text-black mb-2">4.9★</div>
//               <div className="text-gray-600 font-medium">Average Rating</div>
//             </div>
//             <div className="text-center p-8 border border-gray-200 hover:border-black transition-colors duration-300">
//               <div className="text-4xl md:text-5xl font-bold text-black mb-2">98%</div>
//               <div className="text-gray-600 font-medium">Satisfaction Rate</div>
//             </div>
//           </div>

//           <div className="max-w-4xl mx-auto">
//             <div className="bg-gray-50 border-2 border-gray-200 p-12 relative">
//               {/* Quote Icon */}
//               <div className="absolute top-8 right-8">
//                 <Quote className="w-12 h-12 text-gray-300" />
//               </div>

//               <div
//                 className={`transition-all duration-500 ease-in-out ${isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"}`}
//               >
//                 {/* Rating Stars */}
//                 <div className="flex justify-center space-x-1 mb-8">
//                   {[...Array(currentTestimonial.rating)].map((_, i) => (
//                     <Star key={i} className="w-6 h-6 fill-black text-black" />
//                   ))}
//                 </div>

//                 {/* Testimonial Content */}
//                 <blockquote className="text-xl md:text-2xl leading-relaxed mb-12 font-medium text-gray-800 text-center max-w-3xl mx-auto">
//                   "{currentTestimonial.content}"
//                 </blockquote>

//                 {/* Customer Info - Centered */}
//                 <div className="flex flex-col items-center space-y-4">
//                   <img
//                     src={currentTestimonial.image || "/placeholder.svg"}
//                     alt={currentTestimonial.name}
//                     className="w-20 h-20 rounded-full object-cover border-4 border-black grayscale"
//                   />
//                   <div className="text-center">
//                     <div className="font-bold text-xl text-black">{currentTestimonial.name}</div>
//                     <div className="text-gray-600">{currentTestimonial.role}</div>
//                     <div className="font-semibold text-black">{currentTestimonial.company}</div>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center justify-center space-x-8 mt-12 pt-8 border-t border-gray-200">
//                 <button
//                   onClick={prevTestimonial}
//                   disabled={isAnimating}
//                   className="flex items-center justify-center w-12 h-12 border-2 border-black hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-50"
//                 >
//                   <ChevronLeft className="w-6 h-6" />
//                 </button>

//                 {/* Dots Indicator */}
//                 <div className="flex space-x-3">
//                   {testimonials.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={() => !isAnimating && setCurrentIndex(index)}
//                       className={`w-3 h-3 border border-black transition-all duration-300 ${
//                         index === currentIndex ? "bg-black" : "bg-white hover:bg-gray-200"
//                       }`}
//                       disabled={isAnimating}
//                     />
//                   ))}
//                 </div>

//                 <button
//                   onClick={nextTestimonial}
//                   disabled={isAnimating}
//                   className="flex items-center justify-center w-12 h-12 border-2 border-black hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-50"
//                 >
//                   <ChevronRight className="w-6 h-6" />
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="max-w-2xl mx-auto">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="flex items-center space-x-4 p-6 border border-gray-200">
//                 <div className="w-4 h-4 bg-black"></div>
//                 <span className="text-gray-800 font-medium">Verified Client Reviews</span>
//               </div>
//               <div className="flex items-center space-x-4 p-6 border border-gray-200">
//                 <div className="w-4 h-4 bg-black"></div>
//                 <span className="text-gray-800 font-medium">Quality Guaranteed</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default TestimonialsComponent


"use client"
import type React from "react"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  image: string
}

const TestimonialsComponent: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Alex Smith",
      role: "Marketing Director",
      company: "TechFlow Inc.",
      content:
        "I purchased a hardware project from This Matt and it exceeded all my expectations. The components were neatly arranged, fully functional, and came with proper documentation and circuit diagrams.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Emily Parker",
      role: "CEO",
      company: "StartupLab",
      content:
        "The software project I received from This Matt was absolutely top-notch. The user interface was smooth, the code was clean and well-commented, and everything ran without issues.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b69b3ce3?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Product Manager",
      company: "InnovateCorp",
      content:
        "Matt is a reliable partner for students and professionals alike — whether it's hardware, software, or AI-based projects, they provide clear guidance and real-world solutions that truly make a difference.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "David Kim",
      role: "CTO",
      company: "FutureTech Solutions",
      content:
        "This Matt helped me with an AI project that really stood out. It included real-time data analysis and machine learning models that actually worked as described.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
  ]

  const nextTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const prevTestimonial = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-semibold mb-8 bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg">
            <Star className="w-4 h-4 fill-current" />
            <span>Client Testimonials</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                What Our Clients Say
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mt-8">
            Discover how our professional services have helped businesses achieve their goals through innovative
            solutions and exceptional quality.
          </p>
        </div>

        <div className="space-y-16">
          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { number: "500+", label: "Happy Clients", gradient: "from-cyan-500 to-blue-500" },
              { number: "4.9★", label: "Average Rating", gradient: "from-emerald-500 to-green-500" },
              { number: "98%", label: "Satisfaction Rate", gradient: "from-amber-500 to-orange-500" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Main Testimonial Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white to-slate-50/80 backdrop-blur-sm rounded-3xl border border-white/50 shadow-2xl p-8 md:p-12 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500 rounded-full translate-x-1/2 translate-y-1/2"></div>
              </div>

              {/* Quote Icon */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8">
                <Quote className="w-10 h-10 md:w-12 md:h-12 text-cyan-200" />
              </div>

              <div
                className={`relative transition-all duration-500 ease-in-out ${
                  isAnimating ? "opacity-0 transform translate-y-4" : "opacity-100 transform translate-y-0"
                }`}
              >
                {/* Rating Stars */}
                <div className="flex justify-center space-x-1 mb-8">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-xl md:text-2xl leading-relaxed mb-12 font-medium text-slate-700 text-center max-w-3xl mx-auto">
                  "{currentTestimonial.content}"
                </blockquote>

                {/* Customer Info - Centered */}
                <div className="flex flex-col items-center space-y-4">
                  <div className="relative">
                    <img
                      src={currentTestimonial.image || "/placeholder.svg"}
                      alt={currentTestimonial.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg grayscale hover:grayscale-0 transition-all duration-300"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-xl bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-slate-600">{currentTestimonial.role}</div>
                    <div className="font-semibold text-slate-800">{currentTestimonial.company}</div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center space-x-8 mt-12 pt-8 border-t border-slate-200/60">
                <button
                  onClick={prevTestimonial}
                  disabled={isAnimating}
                  className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-slate-200 shadow-lg hover:shadow-xl hover:scale-110 hover:bg-slate-50 transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-slate-700" />
                </button>

                {/* Dots Indicator */}
                <div className="flex space-x-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => !isAnimating && setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex 
                          ? "bg-gradient-to-r from-cyan-500 to-blue-500 w-6" 
                          : "bg-slate-300 hover:bg-slate-400"
                      }`}
                      disabled={isAnimating}
                    />
                  ))}
                </div>

                <button
                  onClick={nextTestimonial}
                  disabled={isAnimating}
                  className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-slate-200 shadow-lg hover:shadow-xl hover:scale-110 hover:bg-slate-50 transition-all duration-300 disabled:opacity-50"
                >
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-slate-700" />
                </button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-4 p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-3 h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">Verified Client Reviews</span>
              </div>
              <div className="flex items-center space-x-4 p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
                <span className="text-slate-700 font-medium">Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestimonialsComponent
