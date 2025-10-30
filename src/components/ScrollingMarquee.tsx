"use client"

import React, { useEffect, useState } from "react"
import { GraduationCap, BookOpen, Computer, Code, TrendingUp, Users, Zap, Wrench } from "lucide-react"

interface ProgramItem {
  name: string
  icon: React.ReactNode
  description: string
}

const EducationalProgramsBelt: React.FC = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const programs: ProgramItem[] = [
    {
      name: "BE",
      icon: <GraduationCap className="w-8 h-8" />,
      description: "Bachelor of Engineering",
    },
    {
      name: "ME",
      icon: <BookOpen className="w-8 h-8" />,
      description: "Master of Engineering",
    },
    {
      name: "MCA",
      icon: <Computer className="w-8 h-8" />,
      description: "Master of Computer Applications",
    },
    {
      name: "BCA",
      icon: <Code className="w-8 h-8" />,
      description: "Bachelor of Computer Applications",
    },
    {
      name: "MBA",
      icon: <TrendingUp className="w-8 h-8" />,
      description: "Master of Business Administration",
    },
    {
      name: "BBA",
      icon: <Users className="w-8 h-8" />,
      description: "Bachelor of Business Administration",
    },
    {
      name: "IEEE",
      icon: <Zap className="w-8 h-8" />,
      description: "IEEE Projects",
    },
    {
      name: "MINI PROJECTS",
      icon: <Wrench className="w-8 h-8" />,
      description: "Mini Projects",
    },
  ]

  if (!mounted) return null

  return (
    <div className="w-full py-8 bg-gradient-to-r from-gray-900 via-black to-gray-900 overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative">
        <div className="relative h-20 flex">
          {/* Left half - items moving left from center */}
          <div className="w-1/2 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-full h-full">
              <div className="flex whitespace-nowrap absolute top-0 h-full items-center justify-end animate-scroll-left-from-center">
                {[...Array(4)].map((_, copyIndex) => (
                  <React.Fragment key={`left-copy-${copyIndex}`}>
                    {programs
                      .slice(0, 4)
                      .reverse()
                      .map((program, index) => (
                        <div key={`left-${copyIndex}-${index}`} className="flex-shrink-0 mx-4 group cursor-pointer">
                          <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10">
                            <div className="text-white group-hover:text-gray-200 transition-colors duration-300">
                              {program.icon}
                            </div>
                            <div className="text-white">
                              <div className="font-bold text-lg tracking-wide">{program.name}</div>
                              <div className="text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                {program.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Center divider */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-white to-transparent opacity-50"></div>
          </div>

          {/* Right half - items moving right from center */}
          <div className="w-1/2 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="flex whitespace-nowrap absolute top-0 h-full items-center animate-scroll-right-from-center">
                {[...Array(4)].map((_, copyIndex) => (
                  <React.Fragment key={`right-copy-${copyIndex}`}>
                    {programs.slice(4, 8).map((program, index) => (
                      <div key={`right-${copyIndex}-${index}`} className="flex-shrink-0 mx-4 group cursor-pointer">
                        <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/10">
                          <div className="text-white group-hover:text-gray-200 transition-colors duration-300">
                            {program.icon}
                          </div>
                          <div className="text-white">
                            <div className="font-bold text-lg tracking-wide">{program.name}</div>
                            <div className="text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                              {program.description}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scroll-left-from-center {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 4)); }
        }
        
        @keyframes scroll-right-from-center {
          0% { transform: translateX(calc(-100% / 4)); }
          100% { transform: translateX(0); }
        }

        .animate-scroll-left-from-center {
          animation: scroll-left-from-center 20s linear infinite;
        }

        .animate-scroll-right-from-center {
          animation: scroll-right-from-center 20s linear infinite;
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .animate-scroll-left-from-center,
          .animate-scroll-right-from-center {
            animation-duration: 18s;
          }
        }

        @media (max-width: 768px) {
          .animate-scroll-left-from-center,
          .animate-scroll-right-from-center {
            animation-duration: 15s;
          }
          
          .flex-shrink-0 {
            margin-left: 0.75rem !important;
            margin-right: 0.75rem !important;
          }
          
          .flex-shrink-0 > div {
            padding: 0.5rem 1rem !important;
          }
          
          .flex-shrink-0 svg {
            width: 1.5rem !important;
            height: 1.5rem !important;
          }
          
          .flex-shrink-0 .font-bold {
            font-size: 1rem !important;
          }
        }

        @media (max-width: 640px) {
          .animate-scroll-left-from-center,
          .animate-scroll-right-from-center {
            animation-duration: 12s;
          }
          
          .flex-shrink-0 {
            margin-left: 0.5rem !important;
            margin-right: 0.5rem !important;
          }
          
          .flex-shrink-0 > div {
            padding: 0.375rem 0.75rem !important;
            gap: 0.5rem !important;
          }
          
          .flex-shrink-0 svg {
            width: 1.25rem !important;
            height: 1.25rem !important;
          }
          
          .flex-shrink-0 .font-bold {
            font-size: 0.875rem !important;
          }
        }

        @media (max-width: 480px) {
          .animate-scroll-left-from-center,
          .animate-scroll-right-from-center {
            animation-duration: 10s;
          }
          
          .flex-shrink-0 {
            margin-left: 0.25rem !important;
            margin-right: 0.25rem !important;
          }
          
          .flex-shrink-0 > div {
            padding: 0.25rem 0.5rem !important;
          }
          
          .flex-shrink-0 svg {
            width: 1rem !important;
            height: 1rem !important;
          }
          
          .flex-shrink-0 .font-bold {
            font-size: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  )
}

export default EducationalProgramsBelt
