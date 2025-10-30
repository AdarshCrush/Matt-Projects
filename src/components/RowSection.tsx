// "use client"
// import type React from "react"
// import { useState, useEffect } from "react"
// import { motion } from "framer-motion"

// // Simple Sparkles SVG component
// const Sparkles = (props: React.SVGProps<SVGSVGElement>) => (
//   <svg viewBox="0 0 24 24" fill="none" {...props}>
//     <g>
//       <path
//         d="M12 2L13.09 8.26L19 9.27L14.5 13.14L15.82 19.02L12 15.77L8.18 19.02L9.5 13.14L5 9.27L10.91 8.26L12 2Z"
//         fill="currentColor"
//       />
//     </g>
//   </svg>
// )

// export default function AnimatedTopics() {
//   // Expanded list of topics - keeping only 5 rows with lots of topics in each
//   const topicRows = [
//     [
//       "Higher Order Comp.",
//       "Code Splitting",
//       "PWA",
//       "GraphQL",
//       "Concurrency",
//       "Compliance",
//       "HTTPS",
//       "Regulations",
//       "XSS",
//       "Timers",
//       "React Router",
//       "Webpack",
//       "TypeScript",
//       "ESLint",
//       "Jest",
//       "Cypress",
//       "Redux Toolkit",
//       "Zustand",
//       "SWR",
//       "React Query",
//       "TanStack Query",
//       "Vite",
//       "Server Components",
//       "Client Components",
//       "SSR",
//       "SSG",
//       "ISR",
//       "Next.js",
//       "Remix",
//       "Gatsby",
//       "Redux Saga",
//       "Redux Thunk",
//       "React Context",
//       "CSS Modules",
//       "Styled Components",
//       "Emotion",
//       "Tailwind CSS",
//       "Material UI",
//       "Chakra UI",
//       "Framer Motion",
//     ],
//     [
//       "Dynamic UI",
//       "Concurrency",
//       "CORS",
//       "Regulations",
//       "Error Handling",
//       "Rich and Interactive UI",
//       "Long Polling",
//       "React Hooks",
//       "Code Splitting",
//       "Suspense",
//       "Error Boundaries",
//       "Performance Optimization",
//       "Lazy Loading",
//       "Web Vitals",
//       "LCP",
//       "FID",
//       "CLS",
//       "TTFB",
//       "Responsive Design",
//       "Mobile First",
//       "Accessibility",
//       "ARIA",
//       "Semantic HTML",
//       "DOM Manipulation",
//       "Virtual DOM",
//       "Fiber Architecture",
//       "React Profiler",
//       "Chrome DevTools",
//       "Network Throttling",
//       "Memory Leaks",
//       "Custom Hooks",
//       "Ref Forwarding",
//       "Portal",
//       "Fragments",
//       "Pure Components",
//       "Web Performance",
//       "Server-Sent Events",
//       "HTTP/2",
//       "HTTP/3",
//       "QUIC",
//     ],
//     [
//       "Interactive UI",
//       "MongoDB",
//       "Config Drive UI",
//       "Security Headers",
//       "Node",
//       "Express.js",
//       "Scaling React Apps",
//       "Redux",
//       "Optimizing React Apps",
//       "PostgreSQL",
//       "MySQL",
//       "Redis",
//       "Firebase",
//       "Supabase",
//       "PlanetScale",
//       "Prisma",
//       "TypeORM",
//       "Sequelize",
//       "Mongoose",
//       "JWT",
//       "OAuth2",
//       "OpenID Connect",
//       "Passport.js",
//       "Argon2",
//       "bcrypt",
//       "Content Security Policy",
//       "HSTS",
//       "CSRF Protection",
//       "Rate Limiting",
//       "Input Validation",
//       "Output Sanitization",
//       "SQL Injection Prevention",
//       "NoSQL Injection",
//       "Docker",
//       "Kubernetes",
//       "WebSockets",
//       "Socket.io",
//       "GraphQL Subscriptions",
//       "Real-time Updates",
//     ],
//     [
//       "Reusable Components",
//       "Config Drive UI",
//       "State Management",
//       "Authentication",
//       "XSS",
//       "Scaling React Apps",
//       "Non-blocking I/O",
//       "Asynchronous Programming",
//       "Promises",
//       "Async/Await",
//       "Event Loop",
//       "Closures",
//       "Prototypes",
//       "Inheritance",
//       "ES Modules",
//       "CommonJS",
//       "Webpack",
//       "Rollup",
//       "ESBuild",
//       "SWC",
//       "Babel",
//       "Polyfills",
//       "Progressive Enhancement",
//       "Feature Detection",
//       "Service Workers",
//       "Web Workers",
//       "SharedWorkers",
//       "Workbox",
//       "IndexedDB",
//       "LocalStorage",
//       "SessionStorage",
//       "Cookies",
//       "Cache API",
//       "Push Notifications",
//       "WebRTC",
//       "Optimistic UI",
//       "Pagination",
//       "Infinite Scrolling",
//       "Virtualized Lists",
//     ],
//     [
//       "Concurrency",
//       "Sanitization",
//       "XSS",
//       "Color Contrasts",
//       "Higher Order Comp.",
//       "State Management",
//       "Polyfills",
//       "Uncontrolled Comp.",
//       "Redux",
//       "React Context API",
//       "React Testing Library",
//       "Enzyme",
//       "Storybook",
//       "Chromatic",
//       "CI/CD",
//       "GitHub Actions",
//       "Jenkins",
//       "CircleCI",
//       "TravisCI",
//       "GitLab CI",
//       "Netlify",
//       "Vercel",
//       "AWS Amplify",
//       "Heroku",
//       "Digital Ocean",
//       "Google Cloud",
//       "Azure",
//       "AWS Lambda",
//       "Serverless",
//       "Edge Functions",
//       "Monorepo",
//       "Lerna",
//       "Nx",
//       "Turborepo",
//       "pnpm",
//       "Yarn",
//       "npm",
//       "Internationalization",
//       "i18next",
//       "React-Intl",
//       "RTL Support",
//     ],
//   ]

//   // Create state to track animation progress
//   const [resetKey, setResetKey] = useState(0)

//   // Reset animation every 30 seconds to prevent potential performance issues
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setResetKey((prev) => prev + 1)
//     }, 30000)

//     return () => clearInterval(timer)
//   }, [])

//   // Animation durations (faster speeds as requested)
//   const durations = [80, 90, 75, 85, 95]

//   const customStyles = [
//     {
//       bg: "#000000", // Pure black
//       text: "#ffffff", // Pure white
//       border: "#333333",
//       shadow: "rgba(0, 0, 0, 0.3)",
//       hoverShadow: "rgba(0, 0, 0, 0.5)",
//     },
//     {
//       bg: "#ffffff", // Pure white
//       text: "#000000", // Pure black
//       border: "#e5e5e5",
//       shadow: "rgba(0, 0, 0, 0.1)",
//       hoverShadow: "rgba(0, 0, 0, 0.2)",
//     },
//     {
//       bg: "#1a1a1a", // Dark gray
//       text: "#ffffff", // White text
//       border: "#404040",
//       shadow: "rgba(0, 0, 0, 0.4)",
//       hoverShadow: "rgba(0, 0, 0, 0.6)",
//     },
//     {
//       bg: "#f8f8f8", // Light gray
//       text: "#000000", // Black text
//       border: "#d1d1d1",
//       shadow: "rgba(0, 0, 0, 0.08)",
//       hoverShadow: "rgba(0, 0, 0, 0.15)",
//     },
//     {
//       bg: "#2d2d2d", // Medium gray
//       text: "#ffffff", // White text
//       border: "#525252",
//       shadow: "rgba(0, 0, 0, 0.35)",
//       hoverShadow: "rgba(0, 0, 0, 0.55)",
//     },
//   ]

//   const inlineStyles = `
//     @keyframes shimmer {
//       0% {
//         transform: translateX(-100%);
//       }
//       100% {
//         transform: translateX(100%);
//       }
//     }

//     @keyframes pulse {
//       0%, 100% {
//         transform: scale(1);
//       }
//       50% {
//         transform: scale(1.05);
//       }
//     }

//     @keyframes float {
//       0%, 100% {
//         transform: translateY(0px);
//       }
//       50% {
//         transform: translateY(-10px);
//       }
//     }

//     @keyframes slideUp {
//       0% {
//         transform: translateY(20px);
//         opacity: 0;
//       }
//       100% {
//         transform: translateY(0);
//         opacity: 1;
//       }
//     }

//     .animate-shimmer {
//       animation: shimmer 3s infinite;
//     }

//     .animate-pulse-slow {
//       animation: pulse 4s infinite;
//     }

//     .animate-float {
//       animation: float 6s ease-in-out infinite;
//     }

//     .animate-slide-up {
//       animation: slideUp 0.8s ease-out;
//     }

//     /* Modern typography */
//     .font-display {
//       font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//       font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
//     }

//     /* Responsive container */
//     .container {
//       width: 100%;
//       margin-left: auto;
//       margin-right: auto;
//       padding-left: 1rem;
//       padding-right: 1rem;
//     }

//     /* Responsive breakpoints */
//     @media (min-width: 640px) {
//       .container {
//         max-width: 640px;
//         padding-left: 1.5rem;
//         padding-right: 1.5rem;
//       }
//     }

//     @media (min-width: 768px) {
//       .container {
//         max-width: 768px;
//         padding-left: 2rem;
//         padding-right: 2rem;
//       }
//     }

//     @media (min-width: 1024px) {
//       .container {
//         max-width: 1024px;
//         padding-left: 2.5rem;
//         padding-right: 2.5rem;
//       }
//     }

//     @media (min-width: 1280px) {
//       .container {
//         max-width: 1280px;
//         padding-left: 3rem;
//         padding-right: 3rem;
//       }
//     }

//     @media (min-width: 1536px) {
//       .container {
//         max-width: 1536px;
//         padding-left: 3.5rem;
//         padding-right: 3.5rem;
//       }
//     }

//     /* Enhanced mobile responsiveness */
//     @media (max-width: 375px) {
//       .mobile-small {
//         font-size: 0.75rem;
//         padding: 0.375rem 0.75rem;
//       }
//     }

//     /* Modern scrollbar */
//     ::-webkit-scrollbar {
//       width: 8px;
//       height: 8px;
//     }

//     ::-webkit-scrollbar-track {
//       background: #f1f1f1;
//       border-radius: 4px;
//     }

//     ::-webkit-scrollbar-thumb {
//       background: linear-gradient(to bottom, #333333, #000000);
//       border-radius: 4px;
//     }

//     ::-webkit-scrollbar-thumb:hover {
//       background: linear-gradient(to bottom, #000000, #1a1a1a);
//     }

//     /* Ensure proper text rendering */
//     body {
//       -webkit-font-smoothing: antialiased;
//       -moz-osx-font-smoothing: grayscale;
//       text-rendering: optimizeLegibility;
//     }

//     /* Modern glass effect */
//     .glass-effect {
//       backdrop-filter: blur(16px);
//       -webkit-backdrop-filter: blur(16px);
//       background: rgba(255, 255, 255, 0.95);
//       border: 1px solid rgba(0, 0, 0, 0.1);
//     }

//     /* Black and white gradient text */
//     .gradient-text {
//       background: linear-gradient(135deg, #000000 0%, #333333 100%);
//       -webkit-background-clip: text;
//       -webkit-text-fill-color: transparent;
//       background-clip: text;
//     }

//     /* Modern shadows */
//     .shadow-modern {
//       box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
//     }

//     .shadow-modern-lg {
//       box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
//     }

//     /* Responsive text scaling */
//     .responsive-text-xs { font-size: 0.75rem; }
//     .responsive-text-sm { font-size: 0.875rem; }
//     .responsive-text-base { font-size: 1rem; }
//     .responsive-text-lg { font-size: 1.125rem; }
//     .responsive-text-xl { font-size: 1.25rem; }
//     .responsive-text-2xl { font-size: 1.5rem; }
//     .responsive-text-3xl { font-size: 1.875rem; }
//     .responsive-text-4xl { font-size: 2.25rem; }
//     .responsive-text-5xl { font-size: 3rem; }

//     @media (min-width: 640px) {
//       .responsive-text-xs { font-size: 0.875rem; }
//       .responsive-text-sm { font-size: 1rem; }
//       .responsive-text-base { font-size: 1.125rem; }
//       .responsive-text-lg { font-size: 1.25rem; }
//       .responsive-text-xl { font-size: 1.5rem; }
//       .responsive-text-2xl { font-size: 1.875rem; }
//       .responsive-text-3xl { font-size: 2.25rem; }
//       .responsive-text-4xl { font-size: 3rem; }
//       .responsive-text-5xl { font-size: 3.75rem; }
//     }

//     @media (min-width: 768px) {
//       .responsive-text-xs { font-size: 0.875rem; }
//       .responsive-text-sm { font-size: 1rem; }
//       .responsive-text-base { font-size: 1.125rem; }
//       .responsive-text-lg { font-size: 1.25rem; }
//       .responsive-text-xl { font-size: 1.5rem; }
//       .responsive-text-2xl { font-size: 1.875rem; }
//       .responsive-text-3xl { font-size: 2.25rem; }
//       .responsive-text-4xl { font-size: 3rem; }
//       .responsive-text-5xl { font-size: 4rem; }
//     }

//     @media (min-width: 1024px) {
//       .responsive-text-xs { font-size: 0.875rem; }
//       .responsive-text-sm { font-size: 1rem; }
//       .responsive-text-base { font-size: 1.125rem; }
//       .responsive-text-lg { font-size: 1.25rem; }
//       .responsive-text-xl { font-size: 1.5rem; }
//       .responsive-text-2xl { font-size: 1.875rem; }
//       .responsive-text-3xl { font-size: 2.25rem; }
//       .responsive-text-4xl { font-size: 3rem; }
//       .responsive-text-5xl { font-size: 4.5rem; }
//     }
//   `

//   return (
//     <>
//       <style>{inlineStyles}</style>
//       <div
//         className="min-h-screen flex flex-col relative font-display overflow-hidden"
//         style={{ backgroundColor: "#ffffff" }}
//       >
//         <div className="relative z-10 pt-16 pb-8 sm:pt-20 sm:pb-12 md:pt-24 md:pb-16">
//           <div className="container mx-auto">
//             <div className="text-center space-y-6 sm:space-y-8 md:space-y-10">
//               <div className="space-y-4">
//                 <motion.div
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.8, ease: "easeOut" }}
//                   className="relative"
//                 >
//                   <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-black leading-none tracking-tighter">
//                     TECHNOLOGY
//                   </h1>
//                   <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-gray-600 leading-none tracking-wide mt-2">
//                     SHOWCASE
//                   </h2>
//                 </motion.div>

//                 <motion.div
//                   className="flex justify-center pt-4"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
//                 >
//                   <div className="h-0.5 w-32 sm:w-48 md:w-64 bg-black"></div>
//                 </motion.div>
//               </div>

//               <motion.p
//                 className="responsive-text-lg sm:responsive-text-xl md:responsive-text-2xl font-light max-w-4xl mx-auto leading-relaxed text-gray-700"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
//               >
//                 Explore cutting-edge technologies through dynamic visual experiences
//               </motion.p>
//             </div>
//           </div>
//         </div>

//         <div className="flex-1 flex items-center justify-center relative z-10 py-8 sm:py-12 md:py-16">
//           <div className="w-full max-w-7xl">
//             {topicRows.map((row, rowIndex) => (
//               <div key={`${rowIndex}-${resetKey}`} className="relative mb-4 sm:mb-6 md:mb-8 overflow-hidden">
//                 <div
//                   className="absolute top-0 left-0 w-20 sm:w-24 md:w-32 lg:w-40 xl:w-48 h-full z-10 pointer-events-none"
//                   style={{
//                     background: `linear-gradient(to right, #ffffff 0%, rgba(255, 255, 255, 0.9) 50%, transparent 100%)`,
//                   }}
//                 ></div>
//                 <div
//                   className="absolute top-0 right-0 w-20 sm:w-24 md:w-32 lg:w-40 xl:w-48 h-full z-10 pointer-events-none"
//                   style={{
//                     background: `linear-gradient(to left, #ffffff 0%, rgba(255, 255, 255, 0.9) 50%, transparent 100%)`,
//                   }}
//                 ></div>

//                 <motion.div
//                   className="flex gap-4 sm:gap-5 md:gap-6 whitespace-nowrap py-3 sm:py-4"
//                   animate={{
//                     x:
//                       rowIndex % 2 === 0
//                         ? [-2000, 0] // Left to right
//                         : [0, -2000], // Right to left
//                   }}
//                   transition={{
//                     x: {
//                       duration: durations[rowIndex % durations.length],
//                       ease: "linear",
//                       repeat: Number.POSITIVE_INFINITY,
//                       repeatType: "loop",
//                     },
//                   }}
//                 >
//                   {/* Duplicate topics for continuous flow */}
//                   {[...row, ...row].map((topic, topicIndex) => (
//                     <motion.div
//                       key={`${rowIndex}-${topicIndex}`}
//                       className="px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 whitespace-nowrap font-medium border transition-all duration-300 cursor-pointer shadow-modern mobile-small"
//                       style={{
//                         backgroundColor: customStyles[rowIndex].bg,
//                         color: customStyles[rowIndex].text,
//                         borderColor: customStyles[rowIndex].border,
//                         boxShadow: `0 2px 8px ${customStyles[rowIndex].shadow}`,
//                         fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
//                         borderRadius: rowIndex % 2 === 0 ? "2px" : "20px", // Alternating sharp and rounded corners
//                       }}
//                       whileHover={{
//                         scale: 1.05,
//                         boxShadow: `0 4px 16px ${customStyles[rowIndex].hoverShadow}`,
//                         y: -2,
//                         transition: { duration: 0.2 },
//                       }}
//                       whileTap={{ scale: 0.98 }}
//                     >
//                       {topic}
//                     </motion.div>
//                   ))}
//                 </motion.div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="relative z-10 pb-16 sm:pb-20 md:pb-24">
//           <div className="container mx-auto">
//             <motion.div
//               className="text-center space-y-8 sm:space-y-10 md:space-y-12"
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
//             >
//               <motion.button
//                 whileHover={{
//                   scale: 1.02,
//                   boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
//                 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="px-12 sm:px-16 md:px-20 py-4 sm:py-5 md:py-6 font-semibold responsive-text-base sm:responsive-text-lg transition-all duration-300 shadow-modern-lg relative overflow-hidden group border-2"
//                 style={{
//                   backgroundColor: "#000000",
//                   color: "#ffffff",
//                   borderColor: "#000000",
//                 }}
//                 onMouseEnter={(e) => {
//                   const target = e.target as HTMLButtonElement
//                   target.style.backgroundColor = "#ffffff"
//                   target.style.color = "#000000"
//                   target.style.borderColor = "#000000"
//                 }}
//                 onMouseLeave={(e) => {
//                   const target = e.target as HTMLButtonElement
//                   target.style.backgroundColor = "#000000"
//                   target.style.color = "#ffffff"
//                   target.style.borderColor = "#000000"
//                 }}
//               >
//                 <span className="relative z-10 flex items-center justify-center gap-3 tracking-wide">
//                   <Sparkles className="w-5 h-5" />
//                   EXPLORE NOW
//                 </span>
//               </motion.button>

//               <motion.div
//                 className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12 max-w-4xl mx-auto"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 1.4, duration: 0.8 }}
//               >
//                 {[
//                   { number: "200+", label: "Technologies", icon: "⚡" },
//                   { number: "100+", label: "Projects", icon: "🚀" },
//                   { number: "24/7", label: "Innovation", icon: "💡" },
//                 ].map((stat, index) => (
//                   <motion.div
//                     key={index}
//                     className="text-center p-6 sm:p-8 border border-gray-200 bg-white shadow-modern relative group"
//                     whileHover={{
//                       y: -5,
//                       boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
//                       transition: { duration: 0.2 },
//                     }}
//                     style={{
//                       borderRadius: index === 1 ? "0px" : "2px", // Middle card sharp, others slightly rounded
//                     }}
//                   >
//                     <div className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-2">{stat.number}</div>
//                     <div className="responsive-text-sm sm:responsive-text-base text-gray-600 font-medium tracking-wide uppercase">
//                       {stat.label}
//                     </div>
//                     <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-12"></div>
//                   </motion.div>
//                 ))}
//               </motion.div>

//               <motion.div
//                 className="flex justify-center space-x-4"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 1.6, duration: 0.8 }}
//               >
//                 {[0, 1, 2, 3, 4].map((i) => (
//                   <motion.div
//                     key={i}
//                     className="w-1.5 h-1.5 bg-black"
//                     animate={{
//                       scale: [1, 1.5, 1],
//                       opacity: [0.3, 1, 0.3],
//                     }}
//                     transition={{
//                       duration: 2,
//                       repeat: Number.POSITIVE_INFINITY,
//                       delay: i * 0.2,
//                       ease: "easeInOut",
//                     }}
//                   />
//                 ))}
//               </motion.div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }


"use client"
import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

// Simple Sparkles SVG component
const Sparkles = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <g>
      <path
        d="M12 2L13.09 8.26L19 9.27L14.5 13.14L15.82 19.02L12 15.77L8.18 19.02L9.5 13.14L5 9.27L10.91 8.26L12 2Z"
        fill="currentColor"
      />
    </g>
  </svg>
)

export default function AnimatedTopics() {
  // Expanded list of topics - keeping only 5 rows with lots of topics in each
  const topicRows = [
    [
      "Higher Order Comp.",
      "Code Splitting",
      "PWA",
      "GraphQL",
      "Concurrency",
      "Compliance",
      "HTTPS",
      "Regulations",
      "XSS",
      "Timers",
      "React Router",
      "Webpack",
      "TypeScript",
      "ESLint",
      "Jest",
      "Cypress",
      "Redux Toolkit",
      "Zustand",
      "SWR",
      "React Query",
      "TanStack Query",
      "Vite",
      "Server Components",
      "Client Components",
      "SSR",
      "SSG",
      "ISR",
      "Next.js",
      "Remix",
      "Gatsby",
      "Redux Saga",
      "Redux Thunk",
      "React Context",
      "CSS Modules",
      "Styled Components",
      "Emotion",
      "Tailwind CSS",
      "Material UI",
      "Chakra UI",
      "Framer Motion",
    ],
    [
      "Dynamic UI",
      "Concurrency",
      "CORS",
      "Regulations",
      "Error Handling",
      "Rich and Interactive UI",
      "Long Polling",
      "React Hooks",
      "Code Splitting",
      "Suspense",
      "Error Boundaries",
      "Performance Optimization",
      "Lazy Loading",
      "Web Vitals",
      "LCP",
      "FID",
      "CLS",
      "TTFB",
      "Responsive Design",
      "Mobile First",
      "Accessibility",
      "ARIA",
      "Semantic HTML",
      "DOM Manipulation",
      "Virtual DOM",
      "Fiber Architecture",
      "React Profiler",
      "Chrome DevTools",
      "Network Throttling",
      "Memory Leaks",
      "Custom Hooks",
      "Ref Forwarding",
      "Portal",
      "Fragments",
      "Pure Components",
      "Web Performance",
      "Server-Sent Events",
      "HTTP/2",
      "HTTP/3",
      "QUIC",
    ],
    [
      "Interactive UI",
      "MongoDB",
      "Config Drive UI",
      "Security Headers",
      "Node",
      "Express.js",
      "Scaling React Apps",
      "Redux",
      "Optimizing React Apps",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Firebase",
      "Supabase",
      "PlanetScale",
      "Prisma",
      "TypeORM",
      "Sequelize",
      "Mongoose",
      "JWT",
      "OAuth2",
      "OpenID Connect",
      "Passport.js",
      "Argon2",
      "bcrypt",
      "Content Security Policy",
      "HSTS",
      "CSRF Protection",
      "Rate Limiting",
      "Input Validation",
      "Output Sanitization",
      "SQL Injection Prevention",
      "NoSQL Injection",
      "Docker",
      "Kubernetes",
      "WebSockets",
      "Socket.io",
      "GraphQL Subscriptions",
      "Real-time Updates",
    ],
    [
      "Reusable Components",
      "Config Drive UI",
      "State Management",
      "Authentication",
      "XSS",
      "Scaling React Apps",
      "Non-blocking I/O",
      "Asynchronous Programming",
      "Promises",
      "Async/Await",
      "Event Loop",
      "Closures",
      "Prototypes",
      "Inheritance",
      "ES Modules",
      "CommonJS",
      "Webpack",
      "Rollup",
      "ESBuild",
      "SWC",
      "Babel",
      "Polyfills",
      "Progressive Enhancement",
      "Feature Detection",
      "Service Workers",
      "Web Workers",
      "SharedWorkers",
      "Workbox",
      "IndexedDB",
      "LocalStorage",
      "SessionStorage",
      "Cookies",
      "Cache API",
      "Push Notifications",
      "WebRTC",
      "Optimistic UI",
      "Pagination",
      "Infinite Scrolling",
      "Virtualized Lists",
    ],
    [
      "Concurrency",
      "Sanitization",
      "XSS",
      "Color Contrasts",
      "Higher Order Comp.",
      "State Management",
      "Polyfills",
      "Uncontrolled Comp.",
      "Redux",
      "React Context API",
      "React Testing Library",
      "Enzyme",
      "Storybook",
      "Chromatic",
      "CI/CD",
      "GitHub Actions",
      "Jenkins",
      "CircleCI",
      "TravisCI",
      "GitLab CI",
      "Netlify",
      "Vercel",
      "AWS Amplify",
      "Heroku",
      "Digital Ocean",
      "Google Cloud",
      "Azure",
      "AWS Lambda",
      "Serverless",
      "Edge Functions",
      "Monorepo",
      "Lerna",
      "Nx",
      "Turborepo",
      "pnpm",
      "Yarn",
      "npm",
      "Internationalization",
      "i18next",
      "React-Intl",
      "RTL Support",
    ],
  ]

  // Create state to track animation progress
  const [resetKey, setResetKey] = useState(0)

  // Reset animation every 30 seconds to prevent potential performance issues
  useEffect(() => {
    const timer = setInterval(() => {
      setResetKey((prev) => prev + 1)
    }, 30000)

    return () => clearInterval(timer)
  }, [])

  // Animation durations (faster speeds as requested)
  const durations = [80, 90, 75, 85, 95]

 


    const customStyles = [
    {
      bg: "#000000", // Pure black
      text: "#ffffff", // Pure white
      border: "#333333",
      shadow: "rgba(0, 0, 0, 0.3)",
      hoverShadow: "rgba(0, 0, 0, 0.5)",
    },
    {
      bg: "#ffffff", // Pure white
      text: "#000000", // Pure black
      border: "#e5e5e5",
      shadow: "rgba(0, 0, 0, 0.1)",
      hoverShadow: "rgba(0, 0, 0, 0.2)",
    },
    {
      bg: "#1a1a1a", // Dark gray
      text: "#ffffff", // White text
      border: "#404040",
      shadow: "rgba(0, 0, 0, 0.4)",
      hoverShadow: "rgba(0, 0, 0, 0.6)",
    },
    {
      bg: "#f8f8f8", // Light gray
      text: "#000000", // Black text
      border: "#d1d1d1",
      shadow: "rgba(0, 0, 0, 0.08)",
      hoverShadow: "rgba(0, 0, 0, 0.15)",
    },
    {
      bg: "#2d2d2d", // Medium gray
      text: "#ffffff", // White text
      border: "#525252",
      shadow: "rgba(0, 0, 0, 0.35)",
      hoverShadow: "rgba(0, 0, 0, 0.55)",
    },
  ]

  const inlineStyles = `
    @keyframes shimmer {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }

    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }

    @keyframes float {
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    @keyframes slideUp {
      0% {
        transform: translateY(20px);
        opacity: 0;
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .animate-shimmer {
      animation: shimmer 3s infinite;
    }

    .animate-pulse-slow {
      animation: pulse 4s infinite;
    }

    .animate-float {
      animation: float 6s ease-in-out infinite;
    }

    .animate-slide-up {
      animation: slideUp 0.8s ease-out;
    }

    /* Modern typography */
    .font-display {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
    }

    /* Responsive container */
    .container {
      width: 100%;
      margin-left: auto;
      margin-right: auto;
      padding-left: 1rem;
      padding-right: 1rem;
    }

    /* Responsive breakpoints */
    @media (min-width: 640px) {
      .container {
        max-width: 640px;
        padding-left: 1.5rem;
        padding-right: 1.5rem;
      }
    }

    @media (min-width: 768px) {
      .container {
        max-width: 768px;
        padding-left: 2rem;
        padding-right: 2rem;
      }
    }

    @media (min-width: 1024px) {
      .container {
        max-width: 1024px;
        padding-left: 2.5rem;
        padding-right: 2.5rem;
      }
    }

    @media (min-width: 1280px) {
      .container {
        max-width: 1280px;
        padding-left: 3rem;
        padding-right: 3rem;
      }
    }

    @media (min-width: 1536px) {
      .container {
        max-width: 1536px;
        padding-left: 3.5rem;
        padding-right: 3.5rem;
      }
    }

    /* Enhanced mobile responsiveness */
    @media (max-width: 375px) {
      .mobile-small {
        font-size: 0.75rem;
        padding: 0.375rem 0.75rem;
      }
    }

    /* Modern scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb {
      background: linear-gradient(to bottom, #e0c3fc, #d5aaff);
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: linear-gradient(to bottom, #d5aaff, #e0c3fc);
    }

    /* Ensure proper text rendering */
    body {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }

    /* Modern glass effect */
    .glass-effect {
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      background: rgba(255, 255, 255, 0.95);
      border: 1px solid rgba(0, 0, 0, 0.1);
    }

    /* Colorful gradient text */
    .gradient-text {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Modern shadows */
    .shadow-modern {
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }

    .shadow-modern-lg {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    /* Responsive text scaling */
    .responsive-text-xs { font-size: 0.75rem; }
    .responsive-text-sm { font-size: 0.875rem; }
    .responsive-text-base { font-size: 1rem; }
    .responsive-text-lg { font-size: 1.125rem; }
    .responsive-text-xl { font-size: 1.25rem; }
    .responsive-text-2xl { font-size: 1.5rem; }
    .responsive-text-3xl { font-size: 1.875rem; }
    .responsive-text-4xl { font-size: 2.25rem; }
    .responsive-text-5xl { font-size: 3rem; }

    @media (min-width: 640px) {
      .responsive-text-xs { font-size: 0.875rem; }
      .responsive-text-sm { font-size: 1rem; }
      .responsive-text-base { font-size: 1.125rem; }
      .responsive-text-lg { font-size: 1.25rem; }
      .responsive-text-xl { font-size: 1.5rem; }
      .responsive-text-2xl { font-size: 1.875rem; }
      .responsive-text-3xl { font-size: 2.25rem; }
      .responsive-text-4xl { font-size: 3rem; }
      .responsive-text-5xl { font-size: 3.75rem; }
    }

    @media (min-width: 768px) {
      .responsive-text-xs { font-size: 0.875rem; }
      .responsive-text-sm { font-size: 1rem; }
      .responsive-text-base { font-size: 1.125rem; }
      .responsive-text-lg { font-size: 1.25rem; }
      .responsive-text-xl { font-size: 1.5rem; }
      .responsive-text-2xl { font-size: 1.875rem; }
      .responsive-text-3xl { font-size: 2.25rem; }
      .responsive-text-4xl { font-size: 3rem; }
      .responsive-text-5xl { font-size: 4rem; }
    }

    @media (min-width: 1024px) {
      .responsive-text-xs { font-size: 0.875rem; }
      .responsive-text-sm { font-size: 1rem; }
      .responsive-text-base { font-size: 1.125rem; }
      .responsive-text-lg { font-size: 1.25rem; }
      .responsive-text-xl { font-size: 1.5rem; }
      .responsive-text-2xl { font-size: 1.875rem; }
      .responsive-text-3xl { font-size: 2.25rem; }
      .responsive-text-4xl { font-size: 3rem; }
      .responsive-text-5xl { font-size: 4.5rem; }
    }
  `

  return (
    <>
      <style>{inlineStyles}</style>
      <div
        className="min-h-screen flex flex-col relative font-display overflow-hidden"
        style={{ background: "linear-gradient(180deg, #fafbfc 0%, #f5f7fa 100%)" }}
      >
        <div className="relative z-10 pt-16 pb-8 sm:pt-20 sm:pb-12 md:pt-24 md:pb-16">
          <div className="container mx-auto">
            <div className="text-center space-y-6 sm:space-y-8 md:space-y-10">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative"
                >
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-300 to-blue-400">
                    TECHNOLOGY
                  </h1>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-none tracking-wide mt-2 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-300">
                    SHOWCASE
                  </h2>
                </motion.div>

                <motion.div
                  className="flex justify-center pt-4"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                >
                  <div className="h-0.5 w-32 sm:w-48 md:w-64 bg-gradient-to-r from-purple-300 via-pink-200 to-blue-300"></div>
                </motion.div>
              </div>

              <motion.p
                className="responsive-text-lg sm:responsive-text-xl md:responsive-text-2xl font-light max-w-4xl mx-auto leading-relaxed text-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              >
                Explore cutting-edge technologies through dynamic visual experiences
              </motion.p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative z-10 py-8 sm:py-12 md:py-16">
          <div className="w-full max-w-7xl">
            {topicRows.map((row, rowIndex) => (
              <div key={`${rowIndex}-${resetKey}`} className="relative mb-4 sm:mb-6 md:mb-8 overflow-hidden">
                <div
                  className="absolute top-0 left-0 w-20 sm:w-24 md:w-32 lg:w-40 xl:w-48 h-full z-10 pointer-events-none"
                  style={{
                    background: `linear-gradient(to right, #fafbfc 0%, rgba(250, 251, 252, 0.9) 50%, transparent 100%)`,
                  }}
                ></div>
                <div
                  className="absolute top-0 right-0 w-20 sm:w-24 md:w-32 lg:w-40 xl:w-48 h-full z-10 pointer-events-none"
                  style={{
                    background: `linear-gradient(to left, #fafbfc 0%, rgba(250, 251, 252, 0.9) 50%, transparent 100%)`,
                  }}
                ></div>

                <motion.div
                  className="flex gap-4 sm:gap-5 md:gap-6 whitespace-nowrap py-3 sm:py-4"
                  animate={{
                    x:
                      rowIndex % 2 === 0
                        ? [-2000, 0]
                        : [0, -2000],
                  }}
                  transition={{
                    x: {
                      duration: durations[rowIndex % durations.length],
                      ease: "linear",
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "loop",
                    },
                  }}
                >
                  {[...row, ...row].map((topic, topicIndex) => (
                    <motion.div
                      key={`${rowIndex}-${topicIndex}`}
                      className="px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 whitespace-nowrap font-medium border transition-all duration-300 cursor-pointer shadow-modern mobile-small"
                      style={{
                        background: customStyles[rowIndex].bg,
                        color: customStyles[rowIndex].text,
                        borderColor: customStyles[rowIndex].border,
                        boxShadow: `0 2px 8px ${customStyles[rowIndex].shadow}`,
                        fontSize: "clamp(0.875rem, 2.5vw, 1.125rem)",
                        borderRadius: rowIndex % 2 === 0 ? "2px" : "20px",
                      }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: `0 4px 16px ${customStyles[rowIndex].hoverShadow}`,
                        y: -2,
                        transition: { duration: 0.2 },
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {topic}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 pb-16 sm:pb-20 md:pb-24">
          <div className="container mx-auto">
            <motion.div
              className="text-center space-y-8 sm:space-y-10 md:space-y-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
            >
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 8px 25px rgba(102, 126, 234, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                className="px-12 sm:px-16 md:px-20 py-4 sm:py-5 md:py-6 font-semibold responsive-text-base sm:responsive-text-lg transition-all duration-300 shadow-modern-lg relative overflow-hidden group border-2"
                style={{
                  background: "linear-gradient(135deg, #e0c3fc 0%, #d5aaff 100%)",
                  color: "#4a4a4a",
                  borderColor: "#d5aaff",
                }}
                onMouseEnter={(e) => {
                  const target = e.target as HTMLButtonElement
                  target.style.background = "linear-gradient(135deg, #d5aaff 0%, #e0c3fc 100%)"
                  target.style.transform = "translateY(-2px)"
                }}
                onMouseLeave={(e) => {
                  const target = e.target as HTMLButtonElement
                  target.style.background = "linear-gradient(135deg, #e0c3fc 0%, #d5aaff 100%)"
                  target.style.transform = "translateY(0px)"
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-3 tracking-wide">
                  <Sparkles className="w-5 h-5" />
                  EXPLORE NOW
                </span>
              </motion.button>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
              >
                {[
                  { number: "200+", label: "Technologies", gradient: "from-purple-300 to-pink-200" },
                  { number: "100+", label: "Projects", gradient: "from-cyan-200 to-blue-300" },
                  { number: "24/7", label: "Innovation", gradient: "from-green-300 to-teal-200" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center p-6 sm:p-8 border border-gray-200 bg-white shadow-modern relative group overflow-hidden"
                    whileHover={{
                      y: -5,
                      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                      transition: { duration: 0.2 },
                    }}
                    style={{
                      borderRadius: index === 1 ? "0px" : "2px",
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(135deg, ${stat.gradient.includes('purple') ? '#e0c3fc, #d5aaff' : stat.gradient.includes('cyan') ? '#a8edea, #c4e4ff' : '#d4fc79, #b9fbc0'})`,
                      }}
                    ></div>
                    <div className={`text-3xl sm:text-4xl md:text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-r ${stat.gradient}`}>
                      {stat.number}
                    </div>
                    <div className="responsive-text-sm sm:responsive-text-base text-gray-600 font-medium tracking-wide uppercase">
                      {stat.label}
                    </div>
                    <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r ${stat.gradient} transition-all duration-300 group-hover:w-12`}></div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="flex justify-center space-x-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.8 }}
              >
                {[
                  { color: "#e0c3fc" },
                  { color: "#fbc2eb" },
                  { color: "#a8edea" },
                  { color: "#d4fc79" },
                  { color: "#ffeaa7" },
                ].map((dot, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: dot.color }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}