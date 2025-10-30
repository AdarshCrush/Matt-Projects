// "use client"

// import { useState, useEffect, useRef } from "react"
// import {
//   ChevronLeft, ChevronRight, BookOpen, Users, Award, ArrowRight, GraduationCap, Code, Briefcase,
// } from "lucide-react"

// const AcademicProjectsShowcase = () => {
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isHovered, setIsHovered] = useState(false)
//   const [isHeaderVisible, setIsHeaderVisible] = useState(false)
//   const headerRef = useRef<HTMLDivElement>(null)

//   const academicPrograms = [
//     {
//       id: 1,
//       title: "BE Projects",
//       subtitle: "Bachelor of Engineering",
//       description:
//         "Comprehensive engineering projects covering all major disciplines with industry-standard implementations.",
//       icon: <Code className="w-8 h-8" />,
//       category: "undergraduate",
//       projects: 250,
//       duration: "4 Years",
//       specializations: ["Computer", "Mechanical", "Electrical", "Civil"],
//     },
//     {
//       id: 2,
//       title: "ME Projects",
//       subtitle: "Master of Engineering",
//       description: "Advanced engineering research projects with cutting-edge technology and innovative solutions.",
//       icon: <GraduationCap className="w-8 h-8" />,
//       category: "postgraduate",
//       projects: 180,
//       duration: "2 Years",
//       specializations: ["Research", "Advanced Tech", "Innovation", "Industry 4.0"],
//     },
//     {
//       id: 3,
//       title: "MCA Projects",
//       subtitle: "Master of Computer Applications",
//       description: "Specialized computer application projects focusing on software development and system design.",
//       icon: <Code className="w-8 h-8" />,
//       category: "postgraduate",
//       projects: 200,
//       duration: "3 Years",
//       specializations: ["Web Dev", "Mobile Apps", "AI/ML", "Database"],
//     },
//     {
//       id: 4,
//       title: "BCA Projects",
//       subtitle: "Bachelor of Computer Applications",
//       description: "Foundational computer application projects with practical programming and development skills.",
//       icon: <BookOpen className="w-8 h-8" />,
//       category: "undergraduate",
//       projects: 220,
//       duration: "3 Years",
//       specializations: ["Programming", "Web Tech", "Software", "Systems"],
//     },
//     {
//       id: 5,
//       title: "MBA Projects",
//       subtitle: "Master of Business Administration",
//       description:
//         "Strategic business projects covering management, finance, marketing, and organizational development.",
//       icon: <Briefcase className="w-8 h-8" />,
//       category: "management",
//       projects: 150,
//       duration: "2 Years",
//       specializations: ["Finance", "Marketing", "HR", "Operations"],
//     },
//     {
//       id: 6,
//       title: "BBA Projects",
//       subtitle: "Bachelor of Business Administration",
//       description:
//         "Business administration projects focusing on core management principles and practical applications.",
//       icon: <Users className="w-8 h-8" />,
//       category: "management",
//       projects: 170,
//       duration: "3 Years",
//       specializations: ["Management", "Finance", "Marketing", "Entrepreneurship"],
//     },
//     {
//       id: 7,
//       title: "IEEE Projects",
//       subtitle: "IEEE Standard Projects",
//       description: "Industry-standard IEEE projects with peer-reviewed research and professional documentation.",
//       icon: <Award className="w-8 h-8" />,
//       category: "research",
//       projects: 300,
//       duration: "Flexible",
//       specializations: ["Research", "Publications", "Standards", "Innovation"],
//     },
//     {
//       id: 8,
//       title: "Mini Projects",
//       subtitle: "Quick Implementation Projects",
//       description: "Compact, focused projects perfect for learning specific skills and rapid prototyping.",
//       icon: <Code className="w-8 h-8" />,
//       category: "general",
//       projects: 400,
//       duration: "1-3 Months",
//       specializations: ["Prototypes", "Learning", "Skills", "Portfolio"],
//     },
//   ]

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setIsHeaderVisible(true)
//           }
//         })
//       },
//       { threshold: 0.3 },
//     )

//     if (headerRef.current) {
//       observer.observe(headerRef.current)
//     }

//     return () => observer.disconnect()
//   }, [])

//   useEffect(() => {
//     if (!isHovered) {
//       const interval = setInterval(() => {
//         setCurrentIndex((prevIndex) => (prevIndex === academicPrograms.length - 1 ? 0 : prevIndex + 1))
//       }, 4000)
//       return () => clearInterval(interval)
//     }
//   }, [isHovered, academicPrograms.length])

//   const nextProject = () => {
//     setCurrentIndex((prevIndex) => (prevIndex === academicPrograms.length - 1 ? 0 : prevIndex + 1))
//   }

//   const prevProject = () => {
//     setCurrentIndex((prevIndex) => (prevIndex === 0 ? academicPrograms.length - 1 : prevIndex - 1))
//   }

//   const currentProgram = academicPrograms[currentIndex]

//   const getCategoryColor = (category: string) => {
//     switch (category) {
//       case "undergraduate":
//         return "bg-blue-100 text-blue-800"
//       case "postgraduate":
//         return "bg-purple-100 text-purple-800"
//       case "management":
//         return "bg-green-100 text-green-800"
//       case "research":
//         return "bg-red-100 text-red-800"
//       default:
//         return "bg-gray-100 text-gray-800"
//     }
//   }

//   return (
//     <div className="relative w-full bg-white overflow-hidden">
//       <style jsx>{`
//         @keyframes slideIn {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }
        
//         .animate-slide-in {
//           animation: slideIn 0.8s ease-out forwards;
//         }
        
//         .animate-fade-in {
//           animation: fadeIn 1.2s ease-out forwards;
//         }
        
//         .animate-delay-1 {
//           animation-delay: 0.2s;
//         }
        
//         .animate-delay-2 {
//           animation-delay: 0.4s;
//         }
        
//         .animate-delay-3 {
//           animation-delay: 0.6s;
//         }
//       `}</style>

//       <div className="relative bg-gradient-to-b from-gray-50 to-white">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
//           <div className="text-center space-y-8" ref={headerRef}>
//             <div className="space-y-2">
//               <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
//                 <span
//                   className={`block opacity-0 ${isHeaderVisible ? "animate-slide-in" : ""
//                     }`}
//                 >
//                   Academic Excellence
//                 </span>
//               </h1>

//               <div className="flex justify-center pt-2">
//                 <div
//                   className={`h-1 w-32 sm:w-40 md:w-48 bg-black rounded-full transition-all duration-1000 ease-out opacity-0 ${isHeaderVisible ? "animate-fade-in animate-delay-2" : ""
//                     }`}
//                 ></div>
//               </div>
//             </div>


//             <p
//               className={`text-lg sm:text-xl md:text-2xl text-gray-600 font-medium max-w-4xl mx-auto leading-relaxed opacity-0 ${isHeaderVisible ? "animate-fade-in animate-delay-3" : ""
//                 }`}
//             >
//               Professional project solutions across all major academic disciplines
//             </p>
//           </div>
//         </div>
//       </div>

//       <div
//         className="relative w-full min-h-[700px] lg:min-h-[800px] bg-white"
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         <div className="relative h-full flex items-center container mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <button
//             onClick={prevProject}
//             className="absolute left-0 md:left-4 z-20 p-3 md:p-4 bg-black text-white rounded-full shadow-xl hover:bg-gray-800 hover:scale-110 transition-all duration-300"
//             aria-label="Previous project"
//           >
//             <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
//           </button>

//           <button
//             onClick={nextProject}
//             className="absolute right-0 md:right-4 z-20 p-3 md:p-4 bg-black text-white rounded-full shadow-xl hover:bg-gray-800 hover:scale-110 transition-all duration-300"
//             aria-label="Next project"
//           >
//             <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
//           </button>

//           <div className="w-full px-4 md:px-8 lg:px-16">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
//               <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
//                 <div
//                   className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold tracking-wider ${getCategoryColor(currentProgram.category)}`}
//                 >
//                   {currentProgram.category.toUpperCase()}
//                 </div>

//                 <div className="space-y-3">
//                   <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
//                     {currentProgram.title}
//                   </h2>
//                   <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-medium">{currentProgram.subtitle}</p>
//                 </div>

//                 <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-2xl">
//                   {currentProgram.description}
//                 </p>

//                 <div className="grid grid-cols-2 gap-4 md:gap-6 py-2 md:py-4">
//                   <div className="space-y-1">
//                     <div className="text-xl md:text-2xl font-black text-black">{currentProgram.projects}+</div>
//                     <div className="text-xs md:text-sm text-gray-600 font-medium">Projects Available</div>
//                   </div>
//                   <div className="space-y-1">
//                     <div className="text-xl md:text-2xl font-black text-black">{currentProgram.duration}</div>
//                     <div className="text-xs md:text-sm text-gray-600 font-medium">Program Duration</div>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <h4 className="text-xs md:text-sm font-bold text-gray-900 uppercase tracking-wider">Specializations</h4>
//                   <div className="flex flex-wrap gap-2">
//                     {currentProgram.specializations.map((spec, index) => (
//                       <span
//                         key={index}
//                         className="px-2 md:px-3 py-1 bg-gray-100 text-gray-800 text-xs md:text-sm font-medium rounded-full border border-gray-200"
//                       >
//                         {spec}
//                       </span>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6">
//                   <button className="group inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base">
//                     <BookOpen className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
//                     <span>Explore Projects</span>
//                     <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-1 md:ml-2 group-hover:translate-x-1 transition-transform" />
//                   </button>

//                   <button className="inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-black text-black font-bold rounded-lg hover:bg-black hover:text-white transition-all duration-300 text-sm md:text-base">
//                     <span>Get Details</span>
//                   </button>
//                 </div>
//               </div>

//               <div className="relative flex items-center justify-center order-1 lg:order-2 mb-8 lg:mb-0">
//                 <div className="relative w-full max-w-md md:max-w-lg h-[350px] md:h-[400px] lg:h-[500px]">
//                   <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl md:rounded-3xl shadow-xl md:shadow-2xl border border-gray-200 p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-4 md:space-y-6">
//                     <div className="p-4 md:p-6 bg-black text-white rounded-xl md:rounded-2xl shadow-lg">{currentProgram.icon}</div>

//                     <div className="space-y-2 md:space-y-3">
//                       <h3 className="text-xl md:text-2xl font-black text-gray-900">{currentProgram.title}</h3>
//                       <p className="text-gray-600 font-medium text-sm md:text-base">{currentProgram.subtitle}</p>
//                     </div>

//                     <div className="grid grid-cols-2 gap-3 md:gap-4 w-full">
//                       <div className="text-center p-2 md:p-3 bg-white rounded-lg border border-gray-200">
//                         <div className="text-base md:text-lg font-black text-black">{currentProgram.projects}+</div>
//                         <div className="text-xs text-gray-600">Projects</div>
//                       </div>
//                       <div className="text-center p-2 md:p-3 bg-white rounded-lg border border-gray-200">
//                         <div className="text-base md:text-lg font-black text-black">{currentProgram.duration}</div>
//                         <div className="text-xs text-gray-600">Duration</div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-black text-white px-2 py-1 md:px-3 md:py-2 rounded-full shadow-lg z-10 text-xs md:text-sm">
//                     <span className="font-bold">#{currentIndex + 1}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
//           <div className="flex flex-col items-center space-y-3 md:space-y-4">
//             <div className="text-xs md:text-sm text-gray-500 font-medium">
//               {currentIndex + 1} of {academicPrograms.length}
//             </div>
//             <div className="flex space-x-1 md:space-x-2">
//               {academicPrograms.map((_, index) => (
//                 <button
//                   key={index}
//                   onClick={() => setCurrentIndex(index)}
//                   className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-black w-6 md:w-8" : "bg-gray-300 w-1.5 md:w-2 hover:bg-gray-400"
//                     }`}
//                   aria-label={`Go to program ${index + 1}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-gray-50 border-t border-gray-200 py-12 md:py-16">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
//             <div className="text-center">
//               <div className="text-2xl sm:text-3xl md:text-4xl font-black text-black">2000+</div>
//               <div className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">Projects Delivered</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl sm:text-3xl md:text-4xl font-black text-black">99%</div>
//               <div className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">Success Rate</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl sm:text-3xl md:text-4xl font-black text-black">24/7</div>
//               <div className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">Expert Support</div>
//             </div>
//             <div className="text-center">
//               <div className="text-2xl sm:text-3xl md:text-4xl font-black text-black">100%</div>
//               <div className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">Original Work</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AcademicProjectsShowcase


"use client"

import { useState, useEffect, useRef } from "react"
import {
  ChevronLeft, ChevronRight, BookOpen, Users, Award, ArrowRight, GraduationCap, Code, Briefcase,
} from "lucide-react"

const AcademicProjectsShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isHeaderVisible, setIsHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const academicPrograms = [
    {
      id: 1,
      title: "BE Projects",
      subtitle: "Bachelor of Engineering",
      description:
        "Comprehensive engineering projects covering all major disciplines with industry-standard implementations.",
      icon: <Code className="w-8 h-8" />,
      category: "undergraduate",
      projects: 250,
      duration: "4 Years",
      specializations: ["Computer", "Mechanical", "Electrical", "Civil"],
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      accent: "blue"
    },
    {
      id: 2,
      title: "ME Projects",
      subtitle: "Master of Engineering",
      description: "Advanced engineering research projects with cutting-edge technology and innovative solutions.",
      icon: <GraduationCap className="w-8 h-8" />,
      category: "postgraduate",
      projects: 180,
      duration: "2 Years",
      specializations: ["Research", "Advanced Tech", "Innovation", "Industry 4.0"],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      accent: "purple"
    },
    {
      id: 3,
      title: "MCA Projects",
      subtitle: "Master of Computer Applications",
      description: "Specialized computer application projects focusing on software development and system design.",
      icon: <Code className="w-8 h-8" />,
      category: "postgraduate",
      projects: 200,
      duration: "3 Years",
      specializations: ["Web Dev", "Mobile Apps", "AI/ML", "Database"],
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      accent: "green"
    },
    {
      id: 4,
      title: "BCA Projects",
      subtitle: "Bachelor of Computer Applications",
      description: "Foundational computer application projects with practical programming and development skills.",
      icon: <BookOpen className="w-8 h-8" />,
      category: "undergraduate",
      projects: 220,
      duration: "3 Years",
      specializations: ["Programming", "Web Tech", "Software", "Systems"],
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      accent: "orange"
    },
    {
      id: 5,
      title: "MBA Projects",
      subtitle: "Master of Business Administration",
      description:
        "Strategic business projects covering management, finance, marketing, and organizational development.",
      icon: <Briefcase className="w-8 h-8" />,
      category: "management",
      projects: 150,
      duration: "2 Years",
      specializations: ["Finance", "Marketing", "HR", "Operations"],
      gradient: "from-indigo-500 to-blue-500",
      bgGradient: "from-indigo-50 to-blue-50",
      accent: "indigo"
    },
    {
      id: 6,
      title: "BBA Projects",
      subtitle: "Bachelor of Business Administration",
      description:
        "Business administration projects focusing on core management principles and practical applications.",
      icon: <Users className="w-8 h-8" />,
      category: "management",
      projects: 170,
      duration: "3 Years",
      specializations: ["Management", "Finance", "Marketing", "Entrepreneurship"],
      gradient: "from-teal-500 to-cyan-500",
      bgGradient: "from-teal-50 to-cyan-50",
      accent: "teal"
    },
    {
      id: 7,
      title: "IEEE Projects",
      subtitle: "IEEE Standard Projects",
      description: "Industry-standard IEEE projects with peer-reviewed research and professional documentation.",
      icon: <Award className="w-8 h-8" />,
      category: "research",
      projects: 300,
      duration: "Flexible",
      specializations: ["Research", "Publications", "Standards", "Innovation"],
      gradient: "from-red-500 to-orange-500",
      bgGradient: "from-red-50 to-orange-50",
      accent: "red"
    },
    {
      id: 8,
      title: "Mini Projects",
      subtitle: "Quick Implementation Projects",
      description: "Compact, focused projects perfect for learning specific skills and rapid prototyping.",
      icon: <Code className="w-8 h-8" />,
      category: "general",
      projects: 400,
      duration: "1-3 Months",
      specializations: ["Prototypes", "Learning", "Skills", "Portfolio"],
      gradient: "from-gray-600 to-gray-800",
      bgGradient: "from-gray-100 to-gray-200",
      accent: "gray"
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsHeaderVisible(true)
          }
        })
      },
      { threshold: 0.3 },
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex === academicPrograms.length - 1 ? 0 : prevIndex + 1))
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [isHovered, academicPrograms.length])

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex === academicPrograms.length - 1 ? 0 : prevIndex + 1))
  }

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? academicPrograms.length - 1 : prevIndex - 1))
  }

  const currentProgram = academicPrograms[currentIndex]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "undergraduate":
        return "bg-blue-100 text-blue-800 border border-blue-200"
      case "postgraduate":
        return "bg-purple-100 text-purple-800 border border-purple-200"
      case "management":
        return "bg-green-100 text-green-800 border border-green-200"
      case "research":
        return "bg-red-100 text-red-800 border border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  const getAccentButtonClass = (accent: string) => {
    const baseClasses = "group inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 font-bold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
    
    switch (accent) {
      case "blue":
        return `${baseClasses} bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600`
      case "purple":
        return `${baseClasses} bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600`
      case "green":
        return `${baseClasses} bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600`
      case "orange":
        return `${baseClasses} bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600`
      case "indigo":
        return `${baseClasses} bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:from-indigo-600 hover:to-blue-600`
      case "teal":
        return `${baseClasses} bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:from-teal-600 hover:to-cyan-600`
      case "red":
        return `${baseClasses} bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600`
      default:
        return `${baseClasses} bg-gradient-to-r from-gray-600 to-gray-800 text-white hover:from-gray-700 hover:to-gray-900`
    }
  }

  return (
    <div className="relative w-full bg-white overflow-hidden">
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-slide-in {
          animation: slideIn 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fadeIn 1.2s ease-out forwards;
        }
        
        .animate-gradient {
          animation: gradientShift 3s ease infinite;
          background-size: 200% 200%;
        }
        
        .animate-delay-1 {
          animation-delay: 0.2s;
        }
        
        .animate-delay-2 {
          animation-delay: 0.4s;
        }
        
        .animate-delay-3 {
          animation-delay: 0.6s;
        }
      `}</style>

      <div className={`relative bg-gradient-to-br ${currentProgram.bgGradient} transition-all duration-1000 ease-in-out`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="text-center space-y-8" ref={headerRef}>
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                <span
                  className={`block opacity-0 ${isHeaderVisible ? "animate-slide-in" : ""
                    }`}
                >
                  Academic Excellence
                </span>
              </h1>

              <div className="flex justify-center pt-2">
                <div
                  className={`h-1 w-32 sm:w-40 md:w-48 bg-gradient-to-r ${currentProgram.gradient} rounded-full transition-all duration-1000 ease-out opacity-0 ${isHeaderVisible ? "animate-fade-in animate-delay-2 animate-gradient" : ""
                    }`}
                ></div>
              </div>
            </div>

            <p
              className={`text-lg sm:text-xl md:text-2xl text-gray-600 font-medium max-w-4xl mx-auto leading-relaxed opacity-0 ${isHeaderVisible ? "animate-fade-in animate-delay-3" : ""
                }`}
            >
              Professional project solutions across all major academic disciplines
            </p>
          </div>
        </div>
      </div>

      <div
        className="relative w-full min-h-[700px] lg:min-h-[800px] bg-white"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${currentProgram.bgGradient} opacity-20 transition-all duration-1000 ease-in-out`}></div>
        
        <div className="relative h-full flex items-center container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={prevProject}
            className={`absolute left-0 md:left-4 z-20 p-3 md:p-4 bg-gradient-to-r ${currentProgram.gradient} text-white rounded-full shadow-xl hover:scale-110 transition-all duration-300 backdrop-blur-sm`}
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <button
            onClick={nextProject}
            className={`absolute right-0 md:right-4 z-20 p-3 md:p-4 bg-gradient-to-r ${currentProgram.gradient} text-white rounded-full shadow-xl hover:scale-110 transition-all duration-300 backdrop-blur-sm`}
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          <div className="w-full px-4 md:px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
              <div className="space-y-6 md:space-y-8 order-2 lg:order-1 relative z-10">
                <div
                  className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold tracking-wider backdrop-blur-sm ${getCategoryColor(currentProgram.category)}`}
                >
                  {currentProgram.category.toUpperCase()}
                </div>

                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                    {currentProgram.title}
                  </h2>
                  <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-medium">{currentProgram.subtitle}</p>
                </div>

                <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-2xl">
                  {currentProgram.description}
                </p>

                <div className="grid grid-cols-2 gap-4 md:gap-6 py-2 md:py-4">
                  <div className="space-y-1">
                    <div className="text-xl md:text-2xl font-black text-black">{currentProgram.projects}+</div>
                    <div className="text-xs md:text-sm text-gray-600 font-medium">Projects Available</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xl md:text-2xl font-black text-black">{currentProgram.duration}</div>
                    <div className="text-xs md:text-sm text-gray-600 font-medium">Program Duration</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs md:text-sm font-bold text-gray-900 uppercase tracking-wider">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentProgram.specializations.map((spec, index) => (
                      <span
                        key={index}
                        className="px-2 md:px-3 py-1 bg-white/80 backdrop-blur-sm text-gray-800 text-xs md:text-sm font-medium rounded-full border border-gray-200/60 shadow-sm"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6">
                  <button className={getAccentButtonClass(currentProgram.accent)}>
                    <BookOpen className="w-4 h-4 md:w-5 md:h-5 mr-2 md:mr-3" />
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-1 md:ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button className={`inline-flex items-center justify-center px-6 md:px-8 py-3 md:py-4 border-2 border-transparent bg-gradient-to-r ${currentProgram.gradient} bg-clip-text text-transparent font-bold rounded-lg hover:shadow-lg transition-all duration-300 text-sm md:text-base backdrop-blur-sm bg-white/80`}>
                    <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Get Details</span>
                  </button>
                </div>
              </div>

              <div className="relative flex items-center justify-center order-1 lg:order-2 mb-8 lg:mb-0">
                <div className="relative w-full max-w-md md:max-w-lg h-[350px] md:h-[400px] lg:h-[500px]">
                  {/* Floating background elements */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
                  
                  <div className={`absolute inset-0 bg-gradient-to-br ${currentProgram.gradient} rounded-2xl md:rounded-3xl shadow-2xl transform rotate-3 scale-105 opacity-10`}></div>
                  
                  <div className="relative backdrop-blur-sm bg-white/90 rounded-2xl md:rounded-3xl shadow-2xl border border-white/20 p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-4 md:space-y-6 h-full">
                    <div className={`p-4 md:p-6 bg-gradient-to-r ${currentProgram.gradient} text-white rounded-xl md:rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300`}>
                      {currentProgram.icon}
                    </div>

                    <div className="space-y-2 md:space-y-3">
                      <h3 className="text-xl md:text-2xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                        {currentProgram.title}
                      </h3>
                      <p className="text-gray-600 font-medium text-sm md:text-base">{currentProgram.subtitle}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:gap-4 w-full">
                      <div className="text-center p-2 md:p-3 bg-white/80 backdrop-blur-sm rounded-lg border border-white/20 shadow-sm">
                        <div className="text-base md:text-lg font-black text-black">{currentProgram.projects}+</div>
                        <div className="text-xs text-gray-600">Projects</div>
                      </div>
                      <div className="text-center p-2 md:p-3 bg-white/80 backdrop-blur-sm rounded-lg border border-white/20 shadow-sm">
                        <div className="text-base md:text-lg font-black text-black">{currentProgram.duration}</div>
                        <div className="text-xs text-gray-600">Duration</div>
                      </div>
                    </div>
                  </div>

                  <div className={`absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-gradient-to-r ${currentProgram.gradient} text-white px-2 py-1 md:px-3 md:py-2 rounded-full shadow-lg z-10 text-xs md:text-sm backdrop-blur-sm`}>
                    <span className="font-bold">#{currentIndex + 1}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center space-y-3 md:space-y-4">
            <div className="text-xs md:text-sm text-gray-500 font-medium backdrop-blur-sm bg-white/50 px-3 py-1 rounded-full">
              {currentIndex + 1} of {academicPrograms.length}
            </div>
            <div className="flex space-x-1 md:space-x-2 backdrop-blur-sm bg-white/50 p-2 rounded-full">
              {academicPrograms.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 md:h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? `bg-gradient-to-r ${academicPrograms[index].gradient} w-6 md:w-8 shadow-md` 
                      : "bg-gray-300 w-2 md:w-2 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to program ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`bg-gradient-to-r ${currentProgram.bgGradient} border-t border-white/20 py-12 md:py-16 transition-all duration-1000`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: "2000+", label: "Projects Delivered" },
              { number: "99%", label: "Success Rate" },
              { number: "24/7", label: "Expert Support" },
              { number: "100%", label: "Original Work" }
            ].map((stat, index) => (
              <div key={index} className="text-center backdrop-blur-sm bg-white/50 rounded-2xl p-4 md:p-6 shadow-sm border border-white/20">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AcademicProjectsShowcase