// import { Users, Database, Trophy, BarChart3 } from "lucide-react"

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-white py-16 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Main heading */}
//         <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16 leading-tight">
//           Why Our Clients Believe
//           <br />
//           We're Different
//         </h1>

//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Left side - Images with decorative elements */}
//           <div className="relative">
//             {/* Decorative sparkles */}
//             <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 z-10">
//               <div className="flex flex-col gap-2">
//                 <div className="w-6 h-6 bg-black transform rotate-45"></div>
//                 <div className="w-4 h-4 bg-black transform rotate-45"></div>
//                 <div className="w-3 h-3 bg-black transform rotate-45"></div>
//               </div>
//             </div>

//             <div className="relative">
//               {/* Background/main image */}
//               <div className="relative rounded-2xl overflow-hidden">
//                 <img
//                   src="/business-team-meeting-bw.png"
//                   alt="Business team collaborating in modern office"
//                   className="w-full h-auto object-cover filter grayscale"
//                 />
//               </div>

//               {/* Overlapping second image - positioned in bottom left */}
//               <div className="absolute bottom-4 left-4 w-48 h-32 rounded-xl overflow-hidden border-4 border-white shadow-lg">
//                 <img
//                   src="/bw-business-collaboration.png"
//                   alt="Business professionals working"
//                   className="w-full h-full object-cover filter grayscale"
//                 />
//               </div>

//               {/* Large circle with wavy line icon - positioned in bottom right */}
//               <div className="absolute bottom-4 right-4 w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center shadow-lg border-2 border-gray-200">
//                 <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-gray-800">
//                   <path
//                     d="M15 20C20 15 25 25 30 20C35 15 40 25 45 20"
//                     stroke="currentColor"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                   <path
//                     d="M15 30C20 25 25 35 30 30C35 25 40 35 45 30"
//                     stroke="currentColor"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                   <path
//                     d="M15 40C20 35 25 45 30 40C35 35 40 45 45 40"
//                     stroke="currentColor"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                 </svg>
//               </div>
//             </div>
//           </div>

//           {/* Right side - Feature grid */}
//           <div className="bg-gray-900 rounded-2xl p-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//               {/* Certified Experts */}
//               <div className="space-y-4">
//                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
//                   <Users className="w-6 h-6 text-gray-900" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white">Certified Experts</h3>
//                 <p className="text-gray-300 text-sm leading-relaxed">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
//                 </p>
//               </div>

//               {/* Proven Results */}
//               <div className="space-y-4">
//                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
//                   <Database className="w-6 h-6 text-gray-900" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white">Proven Results</h3>
//                 <p className="text-gray-300 text-sm leading-relaxed">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
//                 </p>
//               </div>

//               {/* Award Winning */}
//               <div className="space-y-4">
//                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
//                   <Trophy className="w-6 h-6 text-gray-900" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white">Award Winning</h3>
//                 <p className="text-gray-300 text-sm leading-relaxed">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
//                 </p>
//               </div>

//               {/* Transparent Reporting */}
//               <div className="space-y-4">
//                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
//                   <BarChart3 className="w-6 h-6 text-gray-900" />
//                 </div>
//                 <h3 className="text-xl font-semibold text-white">Transparent Reporting</h3>
//                 <p className="text-gray-300 text-sm leading-relaxed">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }


import { Users, Database, Trophy, BarChart3, Target } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 leading-tight">
          <span className="bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">
            Why Our Clients Believe
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            We're Different
          </span>
        </h1>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Images with decorative elements */}
          <div className="relative">
            {/* Decorative sparkles */}
            <div className="absolute -left-6 -top-6 z-10">
              <div className="flex gap-3">
                <div className="w-3 h-3 bg-amber-200 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-blue-200 rounded-full animate-pulse delay-300"></div>
                <div className="w-1.5 h-1.5 bg-rose-200 rounded-full animate-pulse delay-700"></div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -right-4 top-1/4 z-10">
              <div className="w-6 h-6 bg-emerald-100 rounded-xl rotate-12 animate-float"></div>
            </div>

            <div className="relative">
              {/* Background/main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 mix-blend-overlay"></div>
                <img
                  src="/business-team-meeting-bw.png"
                  alt="Business team collaborating in modern office"
                  className="w-full h-auto object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
              </div>

              {/* Overlapping second image - positioned in bottom left */}
              <div className="absolute -bottom-4 -left-4 w-48 h-32 rounded-xl overflow-hidden border-4 border-white shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-rose-400/10 mix-blend-overlay z-10"></div>
                <img
                  src="/bw-business-collaboration.png"
                  alt="Business professionals working"
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Large circle with wavy line icon - positioned in bottom right */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center shadow-xl border-4 border-white transform hover:scale-105 transition-transform duration-500">
                <div className="relative">
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-blue-600">
                    <path
                      d="M15 20C20 15 25 25 30 20C35 15 40 25 45 20"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15 30C20 25 25 35 30 30C35 25 40 35 45 30"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15 40C20 35 25 45 30 40C35 35 40 45 45 40"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Feature grid */}
          <div className="bg-gradient-to-br from-slate-800 to-blue-900 rounded-3xl p-6 shadow-2xl border border-slate-700/50">
            {/* Header badge */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-cyan-300 text-xs font-semibold tracking-wider">PROVEN EXCELLENCE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Certified Experts */}
              <div className="group p-4 rounded-xl bg-gradient-to-br from-slate-700/50 to-blue-800/50 hover:from-slate-700 hover:to-blue-800 transition-all duration-500 border border-slate-600/30 hover:border-cyan-500/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-2">Certified Experts</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Our team comprises industry-certified professionals with proven track records.
                    </p>
                  </div>
                </div>
              </div>

              {/* Proven Results */}
              <div className="group p-4 rounded-xl bg-gradient-to-br from-slate-700/50 to-blue-800/50 hover:from-slate-700 hover:to-blue-800 transition-all duration-500 border border-slate-600/30 hover:border-emerald-500/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-2">Proven Results</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Track record of delivering measurable outcomes and exceeding client expectations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Award Winning */}
              <div className="group p-4 rounded-xl bg-gradient-to-br from-slate-700/50 to-blue-800/50 hover:from-slate-700 hover:to-blue-800 transition-all duration-500 border border-slate-600/30 hover:border-amber-500/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-2">Award Winning</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Recognized by industry leaders for innovation and exceptional client service.
                    </p>
                  </div>
                </div>
              </div>

              {/* Transparent Reporting */}
              <div className="group p-4 rounded-xl bg-gradient-to-br from-slate-700/50 to-blue-800/50 hover:from-slate-700 hover:to-blue-800 transition-all duration-500 border border-slate-600/30 hover:border-violet-500/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-2">Transparent Reporting</h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      Clear, comprehensive reporting that keeps you informed throughout our partnership.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-6 pt-4 border-t border-slate-700/50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
                  <span className="text-slate-300 text-xs">Ready to experience the difference?</span>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 hover:scale-105 text-sm">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "98%", label: "Client Satisfaction", color: "from-cyan-500 to-blue-500" },
            { number: "500+", label: "Projects Delivered", color: "from-emerald-500 to-green-500" },
            { number: "24/7", label: "Expert Support", color: "from-amber-500 to-orange-500" },
            { number: "10+", label: "Years Experience", color: "from-violet-500 to-purple-500" }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-slate-600 text-xs font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-8px) rotate(12deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}