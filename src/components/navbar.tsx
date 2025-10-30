
"use client"
import data from "../app/utilities/categories.json";

import React, { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
 import { ChevronDown, Menu, X, ChevronRight } from "lucide-react"
import Link from "next/link"   // ✅ added at the very top of your NavBar file

const NavBar = () => {
  const categoriesData =  data.category
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLDivElement>(null)

 

  // Memoized categories data to prevent unnecessary re-renders
  const allCategories = React.useMemo(
    () => (categoriesData ? categoriesData : {}),
    [],
  )

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
        setActiveCategory(null)
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Handle hover with delay
  const handleMouseEnter = (dropdown: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(dropdown)
      // Set the first category as active when dropdown opens
      if (allCategories[dropdown as keyof typeof allCategories]?.length > 0) {
        setActiveCategory(allCategories[dropdown as keyof typeof allCategories][0].title)
      }
    }, 150) // Smooth hover delay
  }

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    hoverTimeoutRef.current = setTimeout(() => {
      if (!dropdownRef.current?.matches(":hover")) {
        setActiveDropdown(null)
        setActiveCategory(null)
      }
    }, 200)
  }

  const handleItemClick = () => {
   setActiveDropdown(null)       // close dropdown
}

  const toggleDropdown = (dropdown: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }

    if (activeDropdown === dropdown) {
      setActiveDropdown(null)
      setActiveCategory(null)
    } else {
      setActiveDropdown(dropdown)
      // Set the first category as active when dropdown opens
      if (allCategories[dropdown as keyof typeof allCategories]?.length > 0) {
        setActiveCategory(allCategories[dropdown as keyof typeof allCategories][0].title)
      }
    }
  }

  const handleCategoryHover = (categoryTitle: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveCategory(categoryTitle)
    }, 100) // Reduced delay for smoother hover
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
    }
  }, [])

  // Animation variants with smoother transitions
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.15,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const categoryVariants = {
    hidden: {
      opacity: 0,
      y: 5,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const courseListVariants = {
    hidden: {
      opacity: 0,
      x: 5,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      x: 5,
      transition: {
        duration: 0.15,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const courseItemVariants = {
    hidden: {
      opacity: 0,
      x: 5,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
        delay: i * 0.03,
      },
    }),
  }

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.2,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.15,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  const navItemVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.15,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  return (
    <nav className="bg-black/50  shadow-lg z-50  fixed top-[0px] w-[100%] border-b text-white border-gray-800" ref={navRef}>
      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <motion.div
              className="w-10 h-10 rounded-full bg-black flex items-center justify-center overflow-hidden border-2 border-gray-300 shadow-md"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
            >
              <img src="/images/logo1.jpeg" alt="MATT Projects Logo" className="w-full h-full object-cover" />
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold  ">MATT PROJECTS</h1>
              <p className="text-xs text-[#82858e]-300 -mt-1">GROW YOUR SKILLS</p>
            </div>
            <div className="sm:hidden">
              <h1 className="text-base font-bold  ">MATT</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            <motion.a
              href="/"
              className="  hover:text-gray-300 transition-colors duration-200 font-medium text-sm"
              variants={navItemVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Home
             
            </motion.a>

            {Object.keys(allCategories).map((courseType) => (
              <div
                key={courseType}
                className="relative"
                onMouseEnter={() => handleMouseEnter(courseType)}
                onMouseLeave={handleMouseLeave}
              >
                <motion.button
                  onClick={() => toggleDropdown(courseType)}
                  className={`flex items-center space-x-1 font-medium transition-all duration-200 py-2 px-1 ${activeDropdown === courseType ? "text-gray-300" : "text-white hover:text-gray-300"
                    }`}
                  variants={navItemVariants}
                  whileHover="hover"
                  whileTap="tap"
                
                >
                  <span className="text-sm">{courseType}</span>
                  <motion.div
                    animate={{ rotate: activeDropdown === courseType ? 180 : 0 }}
                    transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.button>
              </div>
            ))}

            <motion.a
              href="#miniproject"
              className="  hover:text-gray-300 transition-colors duration-200 font-medium text-sm"
              variants={navItemVariants}
              whileHover="hover"
              whileTap="tap"
            >
              MINI PROJECTS
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-gray-300 transition-colors duration-200 p-2"
              variants={navItemVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Desktop Courses Dropdown */}
    {/* Compact Desktop Courses Dropdown */}
<AnimatePresence mode="wait">
  {activeDropdown && (
    <motion.div
      ref={dropdownRef}
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute top-full mx-[25%] bg-white shadow-lg border border-gray-200 z-40"
      onMouseEnter={() => clearTimeout(hoverTimeoutRef.current as NodeJS.Timeout)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Full width background */}
      <div className="w-full h-full bg-white absolute"></div>

      {/* Container with smaller margins */}
      <div className="relative mx-[30px]">
        <div className="max-w-xl mx-auto py-4">
          <div className="flex gap-6">
            {/* Categories Column */}
            <motion.div
              className="w-1/3 space-y-1.5"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.02,
                  },
                },
              }}
              initial="hidden"
              animate="visible"
            >
              {allCategories[activeDropdown as keyof typeof allCategories]?.map((category) => (
                <motion.div
                  key={category.title}
                  variants={categoryVariants}
                  onMouseEnter={() => handleCategoryHover(category.title)}
                  className={`p-2 rounded-md cursor-pointer transition-all duration-150 ${
                    activeCategory === category.title
                      ? "bg-gray-100 border-l-2 border-black"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <motion.div 
                      className="w-7 h-7 bg-black rounded-md flex items-center justify-center text-white text-sm flex-shrink-0"
                      whileHover={{
                        scale: 1.05,
                        rotate: 4,
                        transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] },
                      }}
                    >
                      {category.icon}
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-medium text-xs leading-tight ${
                          activeCategory === category.title
                            ? "text-black"
                            : "text-gray-700 hover:text-black"
                        }`}
                      >
                        {category.title}
                      </h3>
                    </div>
                    <ChevronRight
                      className={`w-3 h-3 transition-all duration-150 ${
                        activeCategory === category.title
                          ? "text-black opacity-100"
                          : "text-gray-400 opacity-0"
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Courses Column */}
            <div  className="w-2/3 pl-6 border-l border-gray-200">
              <AnimatePresence mode="wait">
                {activeCategory ? (
                  <motion.div
                     key={activeCategory}
                    variants={courseListVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="space-y-2"
                  >
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-black mb-0.5">{activeCategory}</h4>
                      <div className="h-px bg-gradient-to-r from-black to-transparent w-1/4"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {allCategories[activeDropdown as keyof typeof allCategories]
                        ?.find((cat) => cat.title === activeCategory)
                        ?.courses.map((course, courseIndex) => (
                          <motion.div
                            key={courseIndex}
                            custom={courseIndex}
                            variants={courseItemVariants}
                            className="group"
                          >
                            <Link
                              href={`/courses/${activeDropdown.toLocaleLowerCase() ?? "default"}/${activeCategory.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()}/${course}`}
                              onClick={handleItemClick}
                              className="flex items-center justify-between text-gray-600 hover:text-black text-xs py-1.5 px-3 rounded hover:bg-gray-50 transition-colors duration-150 group"
                            >
                              <span className="break-words flex-1">{course}</span>
                              <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-black transition-colors duration-150 flex-shrink-0 ml-1.5" />
                            </Link>
                          </motion.div>
                        ))}
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-center h-48 text-gray-400">
                    <div className="text-center">
                      <div className="text-2xl mb-2">👆</div>
                      <p className="text-xs">Select a category to see courses</p>
                    </div>
                  </div>
                )}
              </AnimatePresence >
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )}
</AnimatePresence>



      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="lg:hidden bg-gray-900 border-t border-gray-700 overflow-hidden shadow-inner"
          >
            <div className="px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
              <motion.a
                href="#"
                className="block text-white hover:text-gray-300 transition-colors duration-200 py-2 px-3 rounded-md hover:bg-gray-800"
                variants={navItemVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Home
              </motion.a>

              {Object.keys(allCategories).map((courseType) => (
                <div key={courseType} className="border-b border-gray-700 last:border-b-0 pb-1">
                  <motion.button
                    onClick={() => toggleDropdown(courseType)}
                    className={`flex items-center justify-between w-full text-left py-2 px-3 rounded-md transition-colors duration-200 ${activeDropdown === courseType ? "text-black bg-white" : "text-white hover:bg-gray-800"
                      }`}
                    variants={navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <span>{courseType}</span>
                    <motion.div
                      animate={{ rotate: activeDropdown === courseType ? 180 : 0 }}
                      transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {activeDropdown === courseType && (
                      <motion.div
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="pl-4 mt-1 space-y-1 overflow-hidden"
                      >
                        {allCategories[courseType as keyof typeof allCategories]?.map((category) => (
                          <div key={category.title} className="py-1">
                            <motion.button
                              onClick={() =>
                                setActiveCategory(activeCategory === category.title ? null : category.title)
                              }
                              className={`flex items-center justify-between w-full text-left py-2 px-3 rounded-md transition-colors duration-200 ${activeCategory === category.title
                                ? "text-black bg-gray-200"
                                : "text-white hover:bg-gray-800"
                                }`}
                              variants={navItemVariants}
                              whileHover="hover"
                              whileTap="tap"
                            >
                              <div className="flex items-center space-x-2">
                                <span className="text-lg">{category.icon}</span>
                                <h4 className="font-medium text-sm">{category.title}</h4>
                              </div>
                              <motion.div
                                animate={{ rotate: activeCategory === category.title ? 180 : 0 }}
                                transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
                              >
                                <ChevronDown className="w-4 h-4" />
                              </motion.div>
                            </motion.button>

                            <AnimatePresence>
                              {activeCategory === category.title && (
                                <motion.div
                                  variants={mobileMenuVariants}
                                  initial="hidden"
                                  animate="visible"
                                  exit="exit"
                                  className="space-y-1 pl-6 mt-1 overflow-hidden"
                                >
                                  {category.courses.map((course, courseIndex) => (
                                    <motion.a
                                      key={courseIndex}
                                      custom={courseIndex}
                                      variants={courseItemVariants}
                                      href=""
                                      className="flex items-center justify-between text-xs text-gray-300 hover:text-white transition-colors duration-200 py-2 px-3 rounded-md hover:bg-gray-800"
                                      whileHover="hover"
                                      whileTap="tap"
                                    >
                                      <span className="break-words flex-1">{course}</span>
                                      <ChevronRight className="w-3 h-3 text-gray-500 flex-shrink-0 ml-2" />
                                    </motion.a>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <motion.a
                href="#"
                className="block text-white hover:text-gray-300 transition-colors duration-200 py-2 px-3 rounded-md hover:bg-gray-800"
                variants={navItemVariants}
                whileHover="hover"
                whileTap="tap"
              >
                MINI PROJECTS
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default NavBar
