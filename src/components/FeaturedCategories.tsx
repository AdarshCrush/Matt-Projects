// "use client"
// import { Cpu, Code, Brain, Settings, Users, TrendingUp } from "lucide-react"

// // Simple Sparkles SVG component
// const Sparkles = (props) => (
//   <svg viewBox="0 0 24 24" fill="none" {...props}>
//     <path
//       d="M12 2l1.09 3.41a1 1 0 00.95.69h3.58a1 1 0 01.59 1.81l-2.9 2.11a1 1 0 00-.36 1.11l1.09 3.41a1 1 0 01-1.54 1.11L12 13.77l-2.9 2.11a1 1 0 01-1.54-1.11l1.09-3.41a1 1 0 00-.36-1.11l-2.9-2.11A1 1 0 016.38 6.1h3.58a1 1 0 00.95-.69L12 2z"
//       fill="currentColor"
//     />
//   </svg>
// )

// const AboutPage = () => {
//   return (
//     <div id="miniproject" className="min-h-screen bg-white">
//       {/* Hero Section with Black & White Theme */}
//       <div className="relative bg-white overflow-hidden">
//         {/* Decorative Background Elements */}
//         <div className="absolute inset-0 opacity-5">
//           <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-gray-800 to-black rounded-full blur-3xl"></div>
//           <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-gray-700 to-gray-900 rounded-full blur-3xl"></div>
//           <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-gradient-to-t from-gray-600 to-gray-800 rounded-full blur-3xl"></div>
//         </div>

//         <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//           {/* Main Heading Section */}
//           <div className="space-y-4">
//             <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-black leading-tight tracking-tight text-center">
//               <span className="block">Technology Services &</span>
//               <span className="block bg-gradient-to-r from-gray-800 via-gray-600 to-gray-900 bg-clip-text text-transparent">
//                 Expertise Showcase
//               </span>
//             </h1>
//             {/* Decorative Underline */}
//             <div className="flex justify-center pt-2">
//               <div className="h-1.5 w-24 sm:w-32 md:w-40 bg-gradient-to-r from-gray-800 to-black rounded-full shadow-sm"></div>
//             </div>
//           </div>

//           {/* Main Content Section */}
//           <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
//             {/* Left Text Section */}
//             <div className="order-2 lg:order-1 lg:w-1/2 space-y-8">
//               <div className="space-y-6">
//                 <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
//                   Welcome to{" "}
//                   <span className="font-bold bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
//                     Matt Engineering Solutions
//                   </span>
//                   , your trusted technology partner since 2014. With over 11+ years of experience and more than 1000+
//                   successful projects completed, we specialize in empowering students and businesses through innovative
//                   engineering solutions.
//                 </p>
//               </div>

//               {/* Enhanced Service Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//                 {[
//                   { icon: Cpu, title: "HARDWARE PROJECTS" },
//                   { icon: Code, title: "SOFTWARE PROJECTS" },
//                   { icon: Brain, title: "AI & ML PROJECTS" },
//                   { icon: Settings, title: "MATLAB PROJECTS" },
//                   { icon: Users, title: "ACADEMIC PROJECTS" },
//                   { icon: TrendingUp, title: "DOMAIN PROJECTS" },
//                 ].map((service, index) => (
//                   <div
//                     key={index}
//                     className="group flex items-center space-x-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 transition-all duration-300 border border-gray-300 hover:border-gray-400 hover:shadow-lg"
//                   >
//                     <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-gray-800 to-black flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
//                       <service.icon className="w-6 h-6 text-white" />
//                     </div>
//                     <span className="text-base sm:text-lg font-bold text-black group-hover:text-gray-700 transition-colors duration-300">
//                       {service.title}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//               {/* Enhanced CTA Button */}
//               <div className="pt-4">
//                 <button className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-800 to-black text-white font-bold text-lg rounded-2xl hover:from-gray-900 hover:to-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
//                   <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
//                   <span className="relative z-10">More About Us</span>
//                   <div className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</div>
//                 </button>
//               </div>
//             </div>

//             {/* Right Image Section - Enhanced Professional Gear Animation */}
//             <div className="order-1 lg:order-2 lg:w-1/2 relative flex items-center justify-center py-16 lg:py-20">
//               <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] xl:w-[550px] xl:h-[550px] 2xl:w-[600px] 2xl:h-[600px] max-w-[90vw] max-h-[90vw]">
//                 {/* Outer Rotating Gear - Enhanced with Black & White Theme */}
//                 <div className="absolute inset-0 animate-spin-slow">
//                   <svg
//                     className="w-full h-full drop-shadow-2xl"
//                     viewBox="0 0 400 400"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <defs>
//                       <radialGradient id="outerGear" cx="0.3" cy="0.3">
//                         <stop offset="0%" stopColor="#f3f4f6" />
//                         <stop offset="30%" stopColor="#d1d5db" />
//                         <stop offset="70%" stopColor="#9ca3af" />
//                         <stop offset="100%" stopColor="#6b7280" />
//                       </radialGradient>
//                       <linearGradient id="toothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                         <stop offset="0%" stopColor="#6b7280" />
//                         <stop offset="50%" stopColor="#9ca3af" />
//                         <stop offset="100%" stopColor="#d1d5db" />
//                       </linearGradient>
//                       <filter id="gearShadow" x="-50%" y="-50%" width="200%" height="200%">
//                         <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
//                         <feOffset dx="4" dy="4" result="offset" />
//                         <feFlood floodColor="#374151" floodOpacity="0.4" />
//                         <feComposite in2="offset" operator="in" />
//                         <feMerge>
//                           <feMergeNode />
//                           <feMergeNode in="SourceGraphic" />
//                         </feMerge>
//                       </filter>
//                     </defs>

//                     {/* Professional Gear Teeth */}
//                     <g filter="url(#gearShadow)">
//                       {Array.from({ length: 24 }, (_, i) => {
//                         const baseAngle = i * 15 - 90
//                         const toothWidth = 8
//                         const spaceWidth = 7

//                         const baseRadius = 145
//                         const tipRadius = 190
//                         const rootRadius = 135

//                         const leftAngle = baseAngle - toothWidth / 2
//                         const rightAngle = baseAngle + toothWidth / 2
//                         const leftSpaceAngle = baseAngle - (toothWidth / 2 + spaceWidth)
//                         const rightSpaceAngle = baseAngle + (toothWidth / 2 + spaceWidth)

//                         const toRadians = (deg) => (deg * Math.PI) / 180

//                         const tipLeft = {
//                           x: 200 + Math.cos(toRadians(leftAngle)) * tipRadius,
//                           y: 200 + Math.sin(toRadians(leftAngle)) * tipRadius,
//                         }
//                         const tipRight = {
//                           x: 200 + Math.cos(toRadians(rightAngle)) * tipRadius,
//                           y: 200 + Math.sin(toRadians(rightAngle)) * tipRadius,
//                         }

//                         const baseLeft = {
//                           x: 200 + Math.cos(toRadians(leftAngle)) * baseRadius,
//                           y: 200 + Math.sin(toRadians(leftAngle)) * baseRadius,
//                         }
//                         const baseRight = {
//                           x: 200 + Math.cos(toRadians(rightAngle)) * baseRadius,
//                           y: 200 + Math.sin(toRadians(rightAngle)) * baseRadius,
//                         }

//                         return (
//                           <path
//                             key={i}
//                             d={`M ${baseLeft.x} ${baseLeft.y}
//                                 L ${tipLeft.x} ${tipLeft.y}
//                                 A ${tipRadius} ${tipRadius} 0 0 1 ${tipRight.x} ${tipRight.y}
//                                 L ${baseRight.x} ${baseRight.y}
//                                 A ${baseRadius} ${baseRadius} 0 0 0 ${baseLeft.x} ${baseLeft.y} Z`}
//                             fill="url(#toothGradient)"
//                             stroke="#9ca3af"
//                             strokeWidth="0.5"
//                           />
//                         )
//                       })}
//                     </g>

//                     {/* Main Gear Body */}
//                     <circle cx="200" cy="200" r="145" fill="url(#outerGear)" filter="url(#gearShadow)" />

//                     {/* Gear Face Details */}
//                     <circle cx="200" cy="200" r="130" fill="none" stroke="#6b7280" strokeWidth="2" opacity="0.6" />
//                     <circle cx="200" cy="200" r="115" fill="none" stroke="#6b7280" strokeWidth="1" opacity="0.4" />
//                     <circle cx="200" cy="200" r="100" fill="none" stroke="#6b7280" strokeWidth="1" opacity="0.3" />

//                     {/* Center Hub */}
//                     <circle cx="200" cy="200" r="25" fill="#6b7280" stroke="#9ca3af" strokeWidth="2" />

//                     {/* Bolt Holes */}
//                     {Array.from({ length: 6 }, (_, i) => {
//                       const angle = i * 60
//                       const radAngle = (angle * Math.PI) / 180
//                       const x = 200 + Math.cos(radAngle) * 80
//                       const y = 200 + Math.sin(radAngle) * 80
//                       return <circle key={i} cx={x} cy={y} r="6" fill="#9ca3af" stroke="#6b7280" strokeWidth="1" />
//                     })}

//                     {/* Center Hub Detail */}
//                     <circle cx="200" cy="200" r="15" fill="#9ca3af" />
//                     <circle cx="200" cy="200" r="10" fill="#d1d5db" />
//                   </svg>
//                 </div>

//                 {/* Inner Rotating Gear - Enhanced Black & White Theme */}
//                 <div className="absolute inset-20 animate-spin-reverse">
//                   <svg
//                     className="w-full h-full drop-shadow-xl"
//                     viewBox="0 0 200 200"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <defs>
//                       <radialGradient id="innerGear" cx="0.3" cy="0.3">
//                         <stop offset="0%" stopColor="#6b7280" />
//                         <stop offset="30%" stopColor="#9ca3af" />
//                         <stop offset="70%" stopColor="#d1d5db" />
//                         <stop offset="100%" stopColor="#f3f4f6" />
//                       </radialGradient>
//                       <linearGradient id="innerToothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//                         <stop offset="0%" stopColor="#d1d5db" />
//                         <stop offset="50%" stopColor="#6b7280" />
//                         <stop offset="100%" stopColor="#9ca3af" />
//                       </linearGradient>
//                     </defs>

//                     {/* Inner Gear Teeth */}
//                     <g>
//                       {Array.from({ length: 16 }, (_, i) => {
//                         const baseAngle = i * 22.5 - 90
//                         const toothWidth = 12

//                         const baseRadius = 70
//                         const tipRadius = 85

//                         const leftAngle = baseAngle - toothWidth / 2
//                         const rightAngle = baseAngle + toothWidth / 2

//                         const toRadians = (deg) => (deg * Math.PI) / 180

//                         const tipLeft = {
//                           x: 100 + Math.cos(toRadians(leftAngle)) * tipRadius,
//                           y: 100 + Math.sin(toRadians(leftAngle)) * tipRadius,
//                         }
//                         const tipRight = {
//                           x: 100 + Math.cos(toRadians(rightAngle)) * tipRadius,
//                           y: 100 + Math.sin(toRadians(rightAngle)) * tipRadius,
//                         }

//                         const baseLeft = {
//                           x: 100 + Math.cos(toRadians(leftAngle)) * baseRadius,
//                           y: 100 + Math.sin(toRadians(leftAngle)) * baseRadius,
//                         }
//                         const baseRight = {
//                           x: 100 + Math.cos(toRadians(rightAngle)) * baseRadius,
//                           y: 100 + Math.sin(toRadians(rightAngle)) * baseRadius,
//                         }

//                         return (
//                           <path
//                             key={i}
//                             d={`M ${baseLeft.x} ${baseLeft.y}
//                                 L ${tipLeft.x} ${tipLeft.y}
//                                 A ${tipRadius} ${tipRadius} 0 0 1 ${tipRight.x} ${tipRight.y}
//                                 L ${baseRight.x} ${baseRight.y}
//                                 A ${baseRadius} ${baseRadius} 0 0 0 ${baseLeft.x} ${baseLeft.y} Z`}
//                             fill="url(#innerToothGradient)"
//                             stroke="#d1d5db"
//                             strokeWidth="0.5"
//                           />
//                         )
//                       })}
//                     </g>

//                     <circle cx="100" cy="100" r="70" fill="url(#innerGear)" />
//                     <circle cx="100" cy="100" r="60" fill="none" stroke="#d1d5db" strokeWidth="2" opacity="0.8" />
//                     <circle cx="100" cy="100" r="50" fill="none" stroke="#d1d5db" strokeWidth="1" opacity="0.6" />

//                     {/* Inner gear center */}
//                     <circle cx="100" cy="100" r="20" fill="#d1d5db" />
//                     <circle cx="100" cy="100" r="15" fill="#6b7280" />
//                   </svg>
//                 </div>

//                 {/* Central Professional Image */}
//                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 2xl:w-88 2xl:h-88 rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl z-50 bg-white ring-4 ring-gray-300 ring-opacity-50">
//                   <div className="w-full h-full bg-gradient-to-br from-white to-gray-50 rounded-full p-2">
//                     <img
//                       src="https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&cs=tinysrgb&w=800"
//                       alt="Matt Engineering Solutions - Digital Innovation Partners"
//                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500 shadow-inner grayscale"
//                       loading="lazy"
//                     />
//                   </div>
//                 </div>

//                 {/* Professional Floating Stats */}
//                 <div className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 border-gray-800 z-30 backdrop-blur-sm hover:shadow-3xl transition-shadow duration-300">
//                   <div className="text-center">
//                     <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
//                       1000+
//                     </div>
//                     <div className="text-sm sm:text-base md:text-lg text-gray-600 font-semibold">Projects</div>
//                   </div>
//                 </div>

//                 <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 border-gray-800 z-30 backdrop-blur-sm hover:shadow-3xl transition-shadow duration-300">
//                   <div className="text-center">
//                     <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
//                       11+
//                     </div>
//                     <div className="text-sm sm:text-base md:text-lg text-gray-600 font-semibold">Years</div>
//                   </div>
//                 </div>

//                 {/* Enhanced Floating Icons */}
//                 <div className="absolute top-1/4 -left-8 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300 z-20 border-2 border-gray-800 hover:border-gray-600">
//                   <Code className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-gray-800" />
//                 </div>

//                 <div className="absolute bottom-1/4 -right-8 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300 z-20 border-2 border-gray-800 hover:border-gray-600">
//                   <Brain className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-gray-800" />
//                 </div>

//                 <div className="absolute top-1/3 right-1/4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 z-20 border-2 border-gray-800 hover:border-gray-600">
//                   <Settings className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-800" />
//                 </div>

//                 <div className="absolute top-2/3 left-1/4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 z-20 border-2 border-gray-800 hover:border-gray-600">
//                   <Cpu className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-gray-800" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Professional Stats Section */}
//           <div className="mt-20 sm:mt-24 lg:mt-32">
//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
//               {[
//                 { number: "2014", label: "Established", icon: "🏢" },
//                 { number: "1000+", label: "Projects", icon: "🚀" },
//                 { number: "6", label: "Domains", icon: "🎯" },
//                 { number: "11+", label: "Years Exp", icon: "⭐" },
//               ].map((stat, index) => (
//                 <div
//                   key={index}
//                   className="group text-center p-6 sm:p-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg border-2 border-gray-300 hover:shadow-2xl hover:border-gray-400 transition-all duration-300 transform hover:scale-105"
//                 >
//                   <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 grayscale">
//                     {stat.icon}
//                   </div>
//                   <div className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
//                     {stat.number}
//                   </div>
//                   <div className="text-sm sm:text-base md:text-lg text-gray-600 font-semibold">{stat.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Professional Styles */}
//       <style jsx global>{`
//         @keyframes spin {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
        
//         @keyframes spin-reverse {
//           from { transform: rotate(360deg); }
//           to { transform: rotate(0deg); }
//         }
        
//         .animate-spin-slow {
//           animation: spin 40s infinite linear;
//         }

//         .animate-spin-reverse {
//           animation: spin-reverse 30s infinite linear;
//         }

//         /* Professional responsive typography */
//         @media (max-width: 640px) {
//           .text-6xl { font-size: 3rem; }
//           .text-5xl { font-size: 2.5rem; }
//           .text-4xl { font-size: 2rem; }
//         }

//         @media (max-width: 480px) {
//           .text-6xl { font-size: 2.5rem; }
//           .text-5xl { font-size: 2rem; }
//           .text-4xl { font-size: 1.75rem; }
//         }

//         /* Enhanced hover effects */
//         .hover\:shadow-3xl:hover {
//           box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
//         }

//         /* Smooth scrolling */
//         html {
//           scroll-behavior: smooth;
//         }

//         /* Container overflow protection */
//         .container {
//           overflow-x: hidden;
//         }

//         /* Accessibility improvements */
//         @media (prefers-reduced-motion: reduce) {
//           .animate-spin-slow,
//           .animate-spin-reverse {
//             animation: none;
//           }
          
//           .transform {
//             transform: none !important;
//           }
          
//           .transition-all,
//           .transition-shadow,
//           .transition-transform {
//             transition: none !important;
//           }
//         }

//         /* High contrast mode support */
//         @media (prefers-contrast: high) {
//           .bg-white {
//             background-color: white;
//             border: 3px solid #374151;
//           }
          
//           .text-gray-900 {
//             color: #000000;
//           }
//         }

//         /* Focus states for accessibility */
//         .focus\:outline-none:focus {
//           outline: 3px solid #6b7280;
//           outline-offset: 2px;
//         }

//         /* Mobile optimization */
//         @media (max-width: 768px) {
//           .container {
//             padding-left: 1rem;
//             padding-right: 1rem;
//           }
          
//           .grid {
//             gap: 1rem;
//           }
          
//           .space-y-8 > * + * {
//             margin-top: 1.5rem;
//           }
//         }

//         /* Tablet optimization */
//         @media (min-width: 768px) and (max-width: 1024px) {
//           .animate-spin-slow {
//             animation-duration: 35s;
//           }
//           .animate-spin-reverse {
//             animation-duration: 25s;
//           }
//         }

//         /* Desktop optimization */
//         @media (min-width: 1024px) {
//           .animate-spin-slow {
//             animation-duration: 40s;
//           }
//           .animate-spin-reverse {
//             animation-duration: 30s;
//           }
//         }

//         /* Performance optimization */
//         .animate-spin-slow,
//         .animate-spin-reverse {
//           will-change: transform;
//         }

//         /* Smooth transitions */
//         .transition-all {
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .transition-shadow {
//           transition: box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         .transition-transform {
//           transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }

//         /* Enhanced button hover effects */
//         button:hover {
//           transform: translateY(-2px);
//         }

//         /* Gradient text fallback */
//         .bg-clip-text {
//           -webkit-background-clip: text;
//           background-clip: text;
//         }

//         /* Print styles */
//         @media print {
//           .animate-spin-slow,
//           .animate-spin-reverse {
//             animation: none;
//           }
          
//           .shadow-2xl,
//           .shadow-xl {
//             box-shadow: none;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }

// export default AboutPage


"use client"
import { Cpu, Code, Brain, Settings, Users, TrendingUp } from "lucide-react"

// Simple Sparkles SVG component
const Sparkles = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M12 2l1.09 3.41a1 1 0 00.95.69h3.58a1 1 0 01.59 1.81l-2.9 2.11a1 1 0 00-.36 1.11l1.09 3.41a1 1 0 01-1.54 1.11L12 13.77l-2.9 2.11a1 1 0 01-1.54-1.11l1.09-3.41a1 1 0 00-.36-1.11l-2.9-2.11A1 1 0 016.38 6.1h3.58a1 1 0 00.95-.69L12 2z"
      fill="currentColor"
    />
  </svg>
)

const AboutPage = () => {
  return (
    <div id="miniproject" className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section with Muted Color Theme */}
      <div className="relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-slate-500 to-blue-700 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-gradient-to-t from-cyan-500 to-blue-600 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Main Heading Section */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight text-center">
              <span className="block bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
                Technology Services &
              </span>
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Expertise Showcase
              </span>
            </h1>
            {/* Decorative Underline */}
            <div className="flex justify-center pt-2">
              <div className="h-1.5 w-24 sm:w-32 md:w-40 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-sm"></div>
            </div>
          </div>

          {/* Main Content Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left Text Section */}
            <div className="order-2 lg:order-1 lg:w-1/2 space-y-8">
              <div className="space-y-6">
                <p className="text-base sm:text-lg md:text-xl text-slate-700 leading-relaxed">
                  Welcome to{" "}
                  <span className="font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                    Matt Engineering Solutions
                  </span>
                  , your trusted technology partner since 2014. With over 11+ years of experience and more than 1000+
                  successful projects completed, we specialize in empowering students and businesses through innovative
                  engineering solutions.
                </p>
              </div>

              {/* Enhanced Service Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {[
                  { icon: Cpu, title: "HARDWARE PROJECTS", gradient: "from-cyan-500 to-blue-500" },
                  { icon: Code, title: "SOFTWARE PROJECTS", gradient: "from-emerald-500 to-green-500" },
                  { icon: Brain, title: "AI & ML PROJECTS", gradient: "from-purple-500 to-pink-500" },
                  { icon: Settings, title: "MATLAB PROJECTS", gradient: "from-orange-500 to-red-500" },
                  { icon: Users, title: "ACADEMIC PROJECTS", gradient: "from-indigo-500 to-blue-500" },
                  { icon: TrendingUp, title: "DOMAIN PROJECTS", gradient: "from-teal-500 to-cyan-500" },
                ].map((service, index) => (
                  <div
                    key={index}
                    className="group flex items-center space-x-4 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-base sm:text-lg font-bold text-slate-800 group-hover:text-slate-700 transition-colors duration-300">
                      {service.title}
                    </span>
                  </div>
                ))}
              </div>

              {/* Enhanced CTA Button */}
              <div className="pt-4">
                <button className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-lg rounded-2xl hover:from-cyan-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <span className="relative z-10">More About Us</span>
                  <div className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</div>
                </button>
              </div>
            </div>

            {/* Right Image Section - Enhanced Professional Gear Animation */}
            <div className="order-1 lg:order-2 lg:w-1/2 relative flex items-center justify-center py-16 lg:py-20">
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] xl:w-[550px] xl:h-[550px] 2xl:w-[600px] 2xl:h-[600px] max-w-[90vw] max-h-[90vw]">
                {/* Outer Rotating Gear - Enhanced with Muted Color Theme */}
                <div className="absolute inset-0 animate-spin-slow">
                  <svg
                    className="w-full h-full drop-shadow-2xl"
                    viewBox="0 0 400 400"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <radialGradient id="outerGear" cx="0.3" cy="0.3">
                        <stop offset="0%" stopColor="#f0f9ff" />
                        <stop offset="30%" stopColor="#e0f2fe" />
                        <stop offset="70%" stopColor="#bae6fd" />
                        <stop offset="100%" stopColor="#7dd3fc" />
                      </radialGradient>
                      <linearGradient id="toothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#7dd3fc" />
                        <stop offset="50%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#0ea5e9" />
                      </linearGradient>
                      <filter id="gearShadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
                        <feOffset dx="4" dy="4" result="offset" />
                        <feFlood floodColor="#0ea5e9" floodOpacity="0.3" />
                        <feComposite in2="offset" operator="in" />
                        <feMerge>
                          <feMergeNode />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Professional Gear Teeth */}
                    <g filter="url(#gearShadow)">
                      {Array.from({ length: 24 }, (_, i) => {
                        const baseAngle = i * 15 - 90
                        const toothWidth = 8
                        const spaceWidth = 7

                        const baseRadius = 145
                        const tipRadius = 190
                        const rootRadius = 135

                        const leftAngle = baseAngle - toothWidth / 2
                        const rightAngle = baseAngle + toothWidth / 2
                        const leftSpaceAngle = baseAngle - (toothWidth / 2 + spaceWidth)
                        const rightSpaceAngle = baseAngle + (toothWidth / 2 + spaceWidth)

                        const toRadians = (deg) => (deg * Math.PI) / 180

                        const tipLeft = {
                          x: 200 + Math.cos(toRadians(leftAngle)) * tipRadius,
                          y: 200 + Math.sin(toRadians(leftAngle)) * tipRadius,
                        }
                        const tipRight = {
                          x: 200 + Math.cos(toRadians(rightAngle)) * tipRadius,
                          y: 200 + Math.sin(toRadians(rightAngle)) * tipRadius,
                        }

                        const baseLeft = {
                          x: 200 + Math.cos(toRadians(leftAngle)) * baseRadius,
                          y: 200 + Math.sin(toRadians(leftAngle)) * baseRadius,
                        }
                        const baseRight = {
                          x: 200 + Math.cos(toRadians(rightAngle)) * baseRadius,
                          y: 200 + Math.sin(toRadians(rightAngle)) * baseRadius,
                        }

                        return (
                          <path
                            key={i}
                            d={`M ${baseLeft.x} ${baseLeft.y}
                                L ${tipLeft.x} ${tipLeft.y}
                                A ${tipRadius} ${tipRadius} 0 0 1 ${tipRight.x} ${tipRight.y}
                                L ${baseRight.x} ${baseRight.y}
                                A ${baseRadius} ${baseRadius} 0 0 0 ${baseLeft.x} ${baseLeft.y} Z`}
                            fill="url(#toothGradient)"
                            stroke="#38bdf8"
                            strokeWidth="0.5"
                          />
                        )
                      })}
                    </g>

                    {/* Main Gear Body */}
                    <circle cx="200" cy="200" r="145" fill="url(#outerGear)" filter="url(#gearShadow)" />

                    {/* Gear Face Details */}
                    <circle cx="200" cy="200" r="130" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.6" />
                    <circle cx="200" cy="200" r="115" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.4" />
                    <circle cx="200" cy="200" r="100" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.3" />

                    {/* Center Hub */}
                    <circle cx="200" cy="200" r="25" fill="#38bdf8" stroke="#7dd3fc" strokeWidth="2" />

                    {/* Bolt Holes */}
                    {Array.from({ length: 6 }, (_, i) => {
                      const angle = i * 60
                      const radAngle = (angle * Math.PI) / 180
                      const x = 200 + Math.cos(radAngle) * 80
                      const y = 200 + Math.sin(radAngle) * 80
                      return <circle key={i} cx={x} cy={y} r="6" fill="#7dd3fc" stroke="#38bdf8" strokeWidth="1" />
                    })}

                    {/* Center Hub Detail */}
                    <circle cx="200" cy="200" r="15" fill="#7dd3fc" />
                    <circle cx="200" cy="200" r="10" fill="#e0f2fe" />
                  </svg>
                </div>

                {/* Inner Rotating Gear - Enhanced Muted Color Theme */}
                <div className="absolute inset-20 animate-spin-reverse">
                  <svg
                    className="w-full h-full drop-shadow-xl"
                    viewBox="0 0 200 200"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <radialGradient id="innerGear" cx="0.3" cy="0.3">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="30%" stopColor="#7dd3fc" />
                        <stop offset="70%" stopColor="#bae6fd" />
                        <stop offset="100%" stopColor="#e0f2fe" />
                      </radialGradient>
                      <linearGradient id="innerToothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#bae6fd" />
                        <stop offset="50%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#7dd3fc" />
                      </linearGradient>
                    </defs>

                    {/* Inner Gear Teeth */}
                    <g>
                      {Array.from({ length: 16 }, (_, i) => {
                        const baseAngle = i * 22.5 - 90
                        const toothWidth = 12

                        const baseRadius = 70
                        const tipRadius = 85

                        const leftAngle = baseAngle - toothWidth / 2
                        const rightAngle = baseAngle + toothWidth / 2

                        const toRadians = (deg) => (deg * Math.PI) / 180

                        const tipLeft = {
                          x: 100 + Math.cos(toRadians(leftAngle)) * tipRadius,
                          y: 100 + Math.sin(toRadians(leftAngle)) * tipRadius,
                        }
                        const tipRight = {
                          x: 100 + Math.cos(toRadians(rightAngle)) * tipRadius,
                          y: 100 + Math.sin(toRadians(rightAngle)) * tipRadius,
                        }

                        const baseLeft = {
                          x: 100 + Math.cos(toRadians(leftAngle)) * baseRadius,
                          y: 100 + Math.sin(toRadians(leftAngle)) * baseRadius,
                        }
                        const baseRight = {
                          x: 100 + Math.cos(toRadians(rightAngle)) * baseRadius,
                          y: 100 + Math.sin(toRadians(rightAngle)) * baseRadius,
                        }

                        return (
                          <path
                            key={i}
                            d={`M ${baseLeft.x} ${baseLeft.y}
                                L ${tipLeft.x} ${tipLeft.y}
                                A ${tipRadius} ${tipRadius} 0 0 1 ${tipRight.x} ${tipRight.y}
                                L ${baseRight.x} ${baseRight.y}
                                A ${baseRadius} ${baseRadius} 0 0 0 ${baseLeft.x} ${baseLeft.y} Z`}
                            fill="url(#innerToothGradient)"
                            stroke="#bae6fd"
                            strokeWidth="0.5"
                          />
                        )
                      })}
                    </g>

                    <circle cx="100" cy="100" r="70" fill="url(#innerGear)" />
                    <circle cx="100" cy="100" r="60" fill="none" stroke="#bae6fd" strokeWidth="2" opacity="0.8" />
                    <circle cx="100" cy="100" r="50" fill="none" stroke="#bae6fd" strokeWidth="1" opacity="0.6" />

                    {/* Inner gear center */}
                    <circle cx="100" cy="100" r="20" fill="#bae6fd" />
                    <circle cx="100" cy="100" r="15" fill="#38bdf8" />
                  </svg>
                </div>

                {/* Central Professional Image */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 2xl:w-88 2xl:h-88 rounded-full overflow-hidden border-4 border-white shadow-2xl z-50 bg-white ring-4 ring-cyan-200 ring-opacity-50">
                  <div className="w-full h-full bg-gradient-to-br from-white to-cyan-50 rounded-full p-2">
                    <img
                      src="https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&cs=tinysrgb&w=800"
                      alt="Matt Engineering Solutions - Digital Innovation Partners"
                      className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500 shadow-inner   hover:grayscale-0"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Professional Floating Stats */}
                <div className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 border-cyan-200 z-30 hover:shadow-3xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      1000+
                    </div>
                    <div className="text-sm sm:text-base md:text-lg text-slate-600 font-semibold">Projects</div>
                  </div>
                </div>

                <div className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 border-2 border-cyan-200 z-30 hover:shadow-3xl transition-shadow duration-300">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                      11+
                    </div>
                    <div className="text-sm sm:text-base md:text-lg text-slate-600 font-semibold">Years</div>
                  </div>
                </div>

                {/* Enhanced Floating Icons */}
                <div className="absolute top-1/4 -left-8 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300 z-20 border-2 border-cyan-200 hover:border-cyan-300">
                  <Code className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-cyan-600" />
                </div>

                <div className="absolute bottom-1/4 -right-8 w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-all duration-300 z-20 border-2 border-emerald-200 hover:border-emerald-300">
                  <Brain className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 text-emerald-600" />
                </div>

                <div className="absolute top-1/3 right-1/4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 z-20 border-2 border-purple-200 hover:border-purple-300">
                  <Settings className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-600" />
                </div>

                <div className="absolute top-2/3 left-1/4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300 z-20 border-2 border-orange-200 hover:border-orange-300">
                  <Cpu className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Professional Stats Section */}
          <div className="mt-20 sm:mt-24 lg:mt-32">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
              {[
                { number: "2014", label: "Established", icon: "🏢", gradient: "from-cyan-500 to-blue-500" },
                { number: "1000+", label: "Projects", icon: "🚀", gradient: "from-emerald-500 to-green-500" },
                { number: "6", label: "Domains", icon: "🎯", gradient: "from-amber-500 to-orange-500" },
                { number: "11+", label: "Years Exp", icon: "⭐", gradient: "from-violet-500 to-purple-500" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="group text-center p-6 sm:p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className={`text-3xl sm:text-4xl md:text-4xl font-black mb-3 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base md:text-lg text-slate-600 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Professional Styles */}
      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        .animate-spin-slow {
          animation: spin 40s infinite linear;
        }

        .animate-spin-reverse {
          animation: spin-reverse 30s infinite linear;
        }

        /* Professional responsive typography */
        @media (max-width: 640px) {
          .text-6xl { font-size: 3rem; }
          .text-5xl { font-size: 2.5rem; }
          .text-4xl { font-size: 2rem; }
        }

        @media (max-width: 480px) {
          .text-6xl { font-size: 2.5rem; }
          .text-5xl { font-size: 2rem; }
          .text-4xl { font-size: 1.75rem; }
        }

        /* Enhanced hover effects */
        .hover\:shadow-3xl:hover {
          box-shadow: 0 35px 60px -12px rgba(59, 130, 246, 0.15);
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Container overflow protection */
        .container {
          overflow-x: hidden;
        }

        /* Accessibility improvements */
        @media (prefers-reduced-motion: reduce) {
          .animate-spin-slow,
          .animate-spin-reverse {
            animation: none;
          }
          
          .transform {
            transform: none !important;
          }
          
          .transition-all,
          .transition-shadow,
          .transition-transform {
            transition: none !important;
          }
        }

        /* Focus states for accessibility */
        .focus\:outline-none:focus {
          outline: 3px solid #38bdf8;
          outline-offset: 2px;
        }

        /* Mobile optimization */
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          
          .grid {
            gap: 1rem;
          }
          
          .space-y-8 > * + * {
            margin-top: 1.5rem;
          }
        }

        /* Performance optimization */
        .animate-spin-slow,
        .animate-spin-reverse {
          will-change: transform;
        }

        /* Smooth transitions */
        .transition-all {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .transition-shadow {
          transition: box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .transition-transform {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Enhanced button hover effects */
        button:hover {
          transform: translateY(-2px);
        }

        /* Gradient text fallback */
        .bg-clip-text {
          -webkit-background-clip: text;
          background-clip: text;
        }
      `}</style>
    </div>
  )
}

export default AboutPage