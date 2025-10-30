"use client"
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Monitor, 
  Brain, 
  Calculator, 
  GraduationCap, 
  Globe,
  ChevronRight,
  Zap,
  Code,
  Smartphone,
  Database,
  Eye,
  Heart,
  Shield,
  Sprout,
  Building2,
  ArrowRight,
  Star,
  Lightbulb
} from 'lucide-react';

const ProjectShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const projectData = {
    hardware: {
      title: "Hardware Projects",
      icon: Cpu,
      description: "Electronic components, circuits, and embedded systems",
      color: "from-blue-500 to-cyan-500",
      projects: [
        {
          name: "Embedded Systems",
          subcategories: ["Arduino Projects", "Raspberry Pi Projects", "ARM/STM32 Projects"]
        },
        {
          name: "IoT Projects",
          subcategories: ["Home Automation", "Industrial Monitoring"]
        },
        {
          name: "Robotics",
          subcategories: ["Line Following Robots", "Obstacle Avoidance Robots"]
        },
        {
          name: "Sensor-Based Projects",
          subcategories: ["Gas Sensor", "Temperature Monitoring"]
        },
        {
          name: "Power/Energy Projects",
          subcategories: ["Solar Energy", "Battery Management"]
        }
      ]
    },
    software: {
      title: "Software Projects",
      icon: Monitor,
      description: "Desktop, mobile, and web applications",
      color: "from-purple-500 to-pink-500",
      projects: [
        {
          name: "Web Applications",
          subcategories: ["React/Next.js Projects", "PHP/Laravel Projects", "Django/Flask Projects"]
        },
        {
          name: "Desktop Applications",
          subcategories: ["Python GUI Projects", "Java Swing/JavaFX", "C# .NET Applications"]
        },
        {
          name: "Mobile Applications",
          subcategories: ["Android Java/Kotlin", "Flutter Projects"]
        },
        {
          name: "Database Projects",
          subcategories: ["SQL/NoSQL Integration", "MongoDB Projects"]
        }
      ]
    },
    ai: {
      title: "AI & Machine Learning",
      icon: Brain,
      description: "Predictive models and learning algorithms",
      color: "from-green-500 to-emerald-500",
      projects: [
        {
          name: "Deep Learning",
          subcategories: ["CNN, RNN, LSTM Projects"]
        },
        {
          name: "Natural Language Processing",
          subcategories: ["Chatbots", "Sentiment Analysis"]
        },
        {
          name: "Computer Vision",
          subcategories: ["Object Detection", "Face Recognition"]
        },
        {
          name: "Reinforcement Learning",
          subcategories: []
        }
      ]
    },
    matlab: {
      title: "MATLAB & Simulink",
      icon: Calculator,
      description: "MATLAB-based simulations and algorithms",
      color: "from-orange-500 to-red-500",
      projects: [
        {
          name: "Image Processing",
          subcategories: ["Tumor Detection", "Edge Detection", "Morphological Operations"]
        },
        {
          name: "Signal Processing",
          subcategories: ["ECG/EEG Analysis", "Denoising Filters"]
        },
        {
          name: "Simulink Models",
          subcategories: ["Control Systems", "Power Electronics Simulations"]
        },
        {
          name: "Neural Network Toolbox",
          subcategories: ["Classification", "Regression Tasks"]
        }
      ]
    },
    academic: {
      title: "Academic Projects",
      icon: GraduationCap,
      description: "Final year and mini-projects for students",
      color: "from-indigo-500 to-purple-500",
      projects: [
        {
          name: "B.E/B.Tech Projects",
          subcategories: ["CSE / ECE / EEE / Mech"]
        },
        {
          name: "M.Tech/M.E Projects",
          subcategories: ["Advanced Domain Projects"]
        },
        {
          name: "IEEE Projects",
          subcategories: ["Based on recent IEEE papers"]
        },
        {
          name: "Mini Projects",
          subcategories: []
        }
      ]
    },
    domain: {
      title: "Domain-Based Projects",
      icon: Globe,
      description: "Application area specific solutions",
      color: "from-teal-500 to-blue-500",
      projects: [
        {
          name: "Healthcare",
          subcategories: ["Disease Prediction", "Smart Medical Devices"]
        },
        {
          name: "Finance",
          subcategories: ["Fraud Detection", "Stock Prediction"]
        },
        {
          name: "Security",
          subcategories: ["Surveillance Systems", "Biometric Authentication"]
        },
        {
          name: "Agriculture",
          subcategories: ["Crop Monitoring", "Smart Irrigation"]
        },
        {
          name: "Smart Cities",
          subcategories: ["Traffic Systems", "Waste Management"]
        }
      ]
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const FloatingParticles = () => {
    const particles = Array.from({ length: 20 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
        animate={{
          x: [0, Math.random() * 100 - 50],
          y: [0, Math.random() * 100 - 50],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
      />
    ));
    
    return <div className="absolute inset-0 overflow-hidden pointer-events-none">{particles}</div>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
      <FloatingParticles />
      
      {/* Header */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center py-16 px-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-6"
        >
          <Lightbulb className="w-16 h-16 text-yellow-400" />
        </motion.div>
        
        <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Project Showcase
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Explore our comprehensive collection of innovative projects across multiple domains
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 px-4 pb-16">
        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            <motion.div
              key="categories"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="max-w-7xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(projectData).map(([key, category]) => {
                  const IconComponent = category.icon;
                  return (
                    <motion.div
                      key={key}
                      variants={cardVariants}
                      whileHover={{ 
                        scale: 1.05,
                        rotateY: 5,
                      }}
                      whileTap={{ scale: 0.95 }}
                      onHoverStart={() => setHoveredCard(key)}
                      onHoverEnd={() => setHoveredCard(null)}
                      onClick={() => setSelectedCategory(key)}
                      className="relative group cursor-pointer"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 p-8 h-64">
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                        />
                        
                        <div className="relative z-10">
                          <motion.div
                            animate={hoveredCard === key ? { rotate: 360, scale: 1.2 } : { rotate: 0, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color} mb-4`}
                          >
                            <IconComponent className="w-8 h-8 text-white" />
                          </motion.div>
                          
                          <h3 className="text-2xl font-bold text-white mb-3">
                            {category.title}
                          </h3>
                          
                          <p className="text-gray-300 mb-4 leading-relaxed">
                            {category.description}
                          </p>
                          
                          <motion.div
                            animate={hoveredCard === key ? { x: 5 } : { x: 0 }}
                            className="flex items-center text-blue-400 font-semibold"
                          >
                            Explore Projects
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </motion.div>
                        </div>
                        
                        <motion.div
                          animate={hoveredCard === key ? { scale: 1.1, opacity: 0.1 } : { scale: 1, opacity: 0.05 }}
                          className="absolute -bottom-4 -right-4"
                        >
                          <IconComponent className="w-24 h-24 text-white" />
                        </motion.div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="max-w-6xl mx-auto"
            >
              <div className="mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center text-blue-400 hover:text-blue-300 mb-6 text-lg font-semibold"
                >
                  <ChevronRight className="w-5 h-5 mr-2 rotate-180" />
                  Back to Categories
                </motion.button>
                
                <div className="flex items-center mb-6">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${projectData[selectedCategory].color} mr-6`}
                  >
                    {React.createElement(projectData[selectedCategory].icon, {
                      className: "w-10 h-10 text-white"
                    })}
                  </motion.div>
                  
                  <div>
                    <h2 className="text-4xl font-bold text-white mb-2">
                      {projectData[selectedCategory].title}
                    </h2>
                    <p className="text-xl text-gray-300">
                      {projectData[selectedCategory].description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectData[selectedCategory].projects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-white flex items-center">
                        <Star className="w-5 h-5 text-yellow-400 mr-2" />
                        {project.name}
                      </h3>
                    </div>
                    
                    {project.subcategories.length > 0 && (
                      <div className="space-y-2">
                        {project.subcategories.map((sub, subIndex) => (
                          <motion.div
                            key={subIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (index * 0.1) + (subIndex * 0.05) }}
                            className="flex items-center text-gray-300 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                          >
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3" />
                            {sub}
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
    </div>
  );
};

export default ProjectShowcase;