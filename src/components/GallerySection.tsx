"use client";

import React from 'react';
import { Calendar, Target, Heart, Award, Users, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const values = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Excellence",
      description: "Delivering high-quality solutions that exceed expectations"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaboration",
      description: "Working together to achieve remarkable results"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation",
      description: "Embracing creativity and cutting-edge technology"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Integrity",
      description: "Building lasting relationships through trust and transparency"
    }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="py-20 px-4 min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] font-sans">
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#2b2d42] to-[#4a4e69]">
            About Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Crafting exceptional experiences through innovation and dedication
          </p>
          
          {/* Decorative elements */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 * i, type: 'spring' }}
                className="w-2 h-2 rounded-full bg-[#4a4e69]"
              />
            ))}
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20"
        >
          {/* History Section */}
          <motion.div 
            variants={fadeInUp}
            className="relative group"
          >
            <div className="relative p-8 h-full bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
              {/* Decorative background element */}
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#f8edeb] opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
              
              {/* Floating Icon */}
              <div className="absolute -top-6 left-8 z-10">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:bg-[#2b2d42] bg-[#4a4e69] shadow-md">
                  <Calendar className="text-white w-6 h-6" />
                </div>
              </div>

              <div className="relative pt-12 z-10">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Our Journey</h3>
                <div className="space-y-5">
                  {[
                    "Founded in 2014 with a vision to revolutionize project solutions",
                    "1000+ Projects successfully delivered across multiple domains",
                    "Growing Community of satisfied clients and partners worldwide"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-3 h-3 rounded-full bg-[#4a4e69]"></div>
                      </div>
                      <p className="text-gray-600 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Animated border effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#4a4e69] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </motion.div>

          {/* Mission & Vision Section */}
          <motion.div 
            variants={fadeInUp}
            className="relative group"
          >
            <div className="relative p-8 h-full bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden">
              {/* Decorative background element */}
              <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-[#f8edeb] opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
              
              {/* Floating Icon */}
              <div className="absolute -top-6 left-8 z-10">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:bg-[#2b2d42] bg-[#4a4e69] shadow-md">
                  <Target className="text-white w-6 h-6" />
                </div>
              </div>

              <div className="relative pt-12 z-10">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Mission & Vision</h3>
                
                <div className="space-y-6">
                  <div className="bg-[#f8f9fa] p-5 rounded-xl group-hover:bg-[#f8edeb] transition-all duration-300">
                    <h4 className="text-lg font-semibold mb-3 text-gray-700 flex items-center">
                      <span className="w-3 h-3 rounded-full bg-[#4a4e69] mr-3"></span>
                      Our Mission
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      To empower individuals and organizations with innovative project solutions that drive success and foster learning across diverse domains.
                    </p>
                  </div>
                  
                  <div className="bg-[#f8f9fa] p-5 rounded-xl group-hover:bg-[#f8edeb] transition-all duration-300">
                    <h4 className="text-lg font-semibold mb-3 text-gray-700 flex items-center">
                      <span className="w-3 h-3 rounded-full bg-[#4a4e69] mr-3"></span>
                      Our Vision
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      To be the global leader in project excellence, creating a world where every idea has the potential to become reality through quality execution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Company Values Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Our Core Values
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The foundational principles that guide our decisions, actions, and relationships
            </p>
          </div>

          {/* Values Grid */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative"
              >
                <div className="relative p-8 h-full transition-all duration-500 group-hover:-translate-y-3 bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 overflow-hidden">
                  {/* Hover background effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-[#f8edeb] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Icon */}
                  <div className="relative z-10">
                    <div className="w-14 h-14 mb-6 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:rotate-12 bg-gradient-to-br from-[#4a4e69] to-[#2b2d42] shadow-md">
                      {React.cloneElement(value.icon, { className: "text-white" })}
                    </div>

                    {/* Content */}
                    <h4 className="text-xl font-bold mb-4 text-gray-800">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#4a4e69] opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform rotate-45 origin-bottom-left"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats Section - Additional modern element */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-24 bg-gradient-to-r from-[#2b2d42] to-[#4a4e69] rounded-3xl p-10 text-white shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10+", label: "Years Experience" },
              { number: "1K+", label: "Projects Completed" },
              { number: "50+", label: "Team Members" },
              { number: "100%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-3">{stat.number}</div>
                <div className="text-sm uppercase tracking-wider opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;