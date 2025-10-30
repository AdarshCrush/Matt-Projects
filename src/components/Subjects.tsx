"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, BookOpen, Cpu, Brain, Calculator, GraduationCap, Building2 } from 'lucide-react';

const CourseExplorer = () => {
  const [activeTab, setActiveTab] = useState(0);

  const subjects = [
    { 
      id: 'software', 
      name: 'Software Projects', 
      icon: <BookOpen className="w-5 h-5" />,
      description: 'Master software development with cutting-edge technologies, frameworks and modern programming practices.',
      testimonial: {
        text: 'The course was beautifully conceptualised, and well presented. The videos were lucid, clear, articulate and informative.',
        author: 'Charles, UK'
      },
      courses: [
        {
          title: 'Full Stack Development Mastery',
          description: 'Build your expertise in modern web technologies including React, Node.js, and cloud deployment strategies.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'Mobile App Development Excellence',
          description: 'Create native and cross-platform mobile applications using React Native, Flutter, and native iOS/Android development.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop&auto=format'
        }
      ]
    },
    { 
      id: 'hardware', 
      name: 'Hardware Projects', 
      icon: <Cpu className="w-5 h-5" />,
      description: 'Design and build innovative hardware solutions with embedded systems, IoT devices and circuit design.',
      testimonial: {
        text: 'Incredible hands-on experience with real hardware components. The projects were challenging and industry-relevant.',
        author: 'Sarah, US'
      },
      courses: [
        {
          title: 'IoT Systems Engineering',
          description: 'Design and implement Internet of Things solutions with sensors, microcontrollers, and wireless communication protocols.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1518314916381-77a37c2a49ae?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'Embedded Systems Development',
          description: 'Master microcontroller programming, real-time systems, and hardware-software integration techniques.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=200&fit=crop&auto=format'
        }
      ]
    },
    { 
      id: 'ai-ml', 
      name: 'AI & Machine Learning', 
      icon: <Brain className="w-5 h-5" />,
      description: 'Dive deep into artificial intelligence, machine learning algorithms and neural networks.',
      testimonial: {
        text: 'Outstanding curriculum covering everything from basics to advanced deep learning. Practical projects were excellent.',
        author: 'Raj, India'
      },
      courses: [
        {
          title: 'Deep Learning & Neural Networks',
          description: 'Explore advanced AI concepts including CNNs, RNNs, transformers, and cutting-edge research applications.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'Machine Learning Fundamentals',
          description: 'Learn supervised and unsupervised learning, data preprocessing, and model evaluation techniques.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=200&fit=crop&auto=format'
        }
      ]
    },
    { 
      id: 'matlab', 
      name: 'MATLAB & Simulink', 
      icon: <Calculator className="w-5 h-5" />,
      description: 'Master technical computing, simulation and modeling with MATLAB and Simulink environments.',
      testimonial: {
        text: 'Perfect blend of theory and practical implementation. The simulation projects were incredibly valuable.',
        author: 'Elena, Germany'
      },
      courses: [
        {
          title: 'Advanced Signal Processing',
          description: 'Implement complex signal processing algorithms, filtering techniques, and frequency domain analysis.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'Control Systems Design',
          description: 'Design and simulate control systems for engineering applications using Simulink modeling tools.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1559087867-ce4c91325525?w=400&h=200&fit=crop&auto=format'
        }
      ]
    },
    { 
      id: 'academic', 
      name: 'Academic Projects', 
      icon: <GraduationCap className="w-5 h-5" />,
      description: 'Excel in academic research with comprehensive project methodologies and research techniques.',
      testimonial: {
        text: 'Structured approach to academic writing and research methodology. Helped me complete my thesis successfully.',
        author: 'Michael, Canada'
      },
      courses: [
        {
          title: 'Research Methodology Excellence',
          description: 'Master academic research techniques, data analysis, and scholarly writing for successful project completion.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'Thesis Writing Workshop',
          description: 'Develop skills in academic writing, literature review, and thesis structuring for academic success.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop&auto=format'
        }
      ]
    },
    { 
      id: 'domain', 
      name: 'Domain-Based Projects', 
      icon: <Building2 className="w-5 h-5" />,
      description: 'Specialize in industry-specific solutions across healthcare, finance, e-commerce and more.',
      testimonial: {
        text: 'Domain expertise combined with technical skills. Perfect preparation for industry-specific challenges.',
        author: 'Priya, Singapore'
      },
      courses: [
        {
          title: 'Healthcare Technology Solutions',
          description: 'Develop healthcare management systems, medical imaging applications, and patient data analytics platforms.',
          type: 'Degree Program',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=200&fit=crop&auto=format'
        },
        {
          title: 'FinTech Development Program',
          description: 'Build financial technology solutions including payment systems, trading platforms, and blockchain applications.',
          type: 'Short Course',
          image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop&auto=format'
        }
      ]
    }
  ];

  const nextTab = () => {
    setActiveTab((prev) => (prev + 1) % subjects.length);
  };

  const prevTab = () => {
    setActiveTab((prev) => (prev - 1 + subjects.length) % subjects.length);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8"
          >
            Explore top subjects
          </motion.h1>
          <div className="w-20 h-1 bg-gray-800 mx-auto rounded-full"></div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-center mb-12">
          <button
            onClick={prevTab}
            className="p-2 rounded-full bg-[#EAE4D5] shadow-md hover:shadow-lg transition-shadow mr-4 lg:hidden"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 lg:gap-8 max-w-6xl">
            {subjects.map((subject, index) => (
              <motion.button
                key={subject.id}
                onClick={() => setActiveTab(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center space-x-2 px-3 sm:px-6 py-3 rounded-full transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${
                  activeTab === index
                    ? 'bg-black text-white shadow-lg'
                    : 'bg-[#EAE4D5] text-gray-700 hover:bg-[#B6B09F] shadow-md'
                }`}
              >
                {subject.icon}
                <span className="hidden sm:inline">{subject.name}</span>
                <span className="sm:hidden">{subject.name.split(' ')[0]}</span>
              </motion.button>
            ))}
          </div>

          <button
            onClick={nextTab}
            className="p-2 rounded-full bg-[#EAE4D5] shadow-md hover:shadow-lg transition-shadow ml-4 lg:hidden"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="max-w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8"
            >
              {/* Left Content */}
              <div className="lg:col-span-2">
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
                >
                  {subjects[activeTab].name}
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-600 text-base lg:text-lg leading-relaxed mb-6"
                >
                  {subjects[activeTab].description}
                </motion.p>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-600 text-sm lg:text-base leading-relaxed mb-6"
                >
                  No matter what your goals are, leading experts from top universities and industry professionals will guide you to achieve them. From foundational concepts to advanced implementations, start learning from the best.
                </motion.p>

                {/* Testimonial */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-[#EAE4D5] border-l-4 border-black p-4 lg:p-6 rounded-r-lg mb-6"
                >
                  <blockquote className="text-gray-700 text-sm lg:text-base italic mb-2">
                    "{subjects[activeTab].testimonial.text}"
                  </blockquote>
                  <cite className="text-gray-900 font-semibold not-italic text-sm">
                    {subjects[activeTab].testimonial.author}
                  </cite>
                </motion.div>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-black text-white px-6 lg:px-8 py-2 lg:py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl text-sm lg:text-base"
                >
                  Explore courses
                </motion.button>
              </div>

              {/* Right Content - Course Cards */}
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
                <div className="flex gap-4">
                  {subjects[activeTab].courses.map((course, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * (index + 1) }}
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                      className="bg-[#EAE4D5] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                      style={{ width: '270px', height: '400px' }}
                    >
                      {/* Course Image/Header */}
                      <div className="relative overflow-hidden" style={{ height: '180px' }}>
                        <img 
                          src={course.image} 
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                          <span className="text-xs font-semibold text-gray-700">
                            {index === 0 ? 'STARWEAVER' : 'BRADFORD'}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <div className="w-8 h-8 bg-black bg-opacity-70 rounded-lg flex items-center justify-center">
                            <div className="w-4 h-4 text-white">
                              {subjects[activeTab].icon}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Course Content */}
                      <div className="p-4 flex flex-col" style={{ height: '220px' }}>
                        <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">
                          {course.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                          {course.description}
                        </p>
                        <div className="mt-auto">
                          <span className="bg-[#B6B09F] text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                            {course.type}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation for Mobile */}
        <div className="flex justify-center mt-12 lg:hidden">
          <div className="flex space-x-2">
            {subjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeTab === index ? 'bg-black' : 'bg-[#B6B09F]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseExplorer;