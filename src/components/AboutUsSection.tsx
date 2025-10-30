"use client";

import React from 'react';
import { ArrowRight, Code, Cpu, Brain, BarChart3, GraduationCap, Globe } from 'lucide-react';

const ShopByCategory = () => {
  const categories = [
    {
      id: 1,
      title: "Hardware Projects",
      description: "Embedded systems, IoT devices, circuit design, and electronics projects for comprehensive learning",
      icon: <Cpu className="w-6 h-6" />,
      projects: "150+ Projects",
      slug: "hardware-projects"
    },
    {
      id: 2,
      title: "Software Projects", 
      description: "Web development, mobile apps, desktop applications, and software solutions for modern businesses",
      icon: <Code className="w-6 h-6" />,
      projects: "200+ Projects",
      slug: "software-projects"
    },
    {
      id: 3,
      title: "AI & ML Projects",
      description: "Deep learning, neural networks, computer vision, and AI applications for cutting-edge technology",
      icon: <Brain className="w-6 h-6" />,
      projects: "180+ Projects",
      slug: "ai-ml-projects"
    },
    {
      id: 4,
      title: "MATLAB Projects",
      description: "Signal processing, control systems, simulation, and mathematical modeling for engineering solutions",
      icon: <BarChart3 className="w-6 h-6" />,
      projects: "120+ Projects",
      slug: "matlab-projects"
    },
    {
      id: 5,
      title: "Academic Projects",
      description: "Research papers, thesis projects, case studies, and academic solutions for educational excellence",
      icon: <GraduationCap className="w-6 h-6" />,
      projects: "300+ Projects",
      slug: "academic-projects"
    },
    {
      id: 6,
      title: "Domain Projects",
      description: "Industry-specific solutions, business applications, and specialized domains for professional growth",
      icon: <Globe className="w-6 h-6" />,
      projects: "250+ Projects",
      slug: "domain-projects"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-12 px-4 sm:py-16 lg:py-20" itemScope itemType="https://schema.org/CollectionPage">
        <div className="max-w-7xl mx-auto">
          {/* SEO Optimized Header */}
          <header className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight">
              Shop by <span className="text-blue-600">Category</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl max-w-3xl mx-auto text-gray-700 leading-relaxed">
              Explore our comprehensive collection of project topics across various domains and industries
            </p>
          </header>

          {/* Standard Cards Grid */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            itemScope 
            itemType="https://schema.org/ItemList"
          >
            {categories.map((category, index) => (
              <article
                key={category.id}
                className="group relative bg-white rounded-xl border border-gray-200 p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
                style={{
                  animation: `fadeInUp ${0.3 + index * 0.1}s ease-out forwards`,
                  opacity: 0,
                  transform: 'translateY(20px)'
                }}
                itemScope
                itemType="https://schema.org/Product"
              >
                {/* Icon Container */}
                <div className="flex items-center justify-center w-14 h-14 mb-4 bg-gray-50 rounded-lg border border-gray-100 group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors duration-300">
                  <div className="text-gray-600 group-hover:text-blue-600 transition-colors duration-300">
                    {category.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h2 
                    className="text-xl font-bold text-gray-900 leading-tight"
                    itemProp="name"
                  >
                    {category.title}
                  </h2>

                  <p 
                    className="text-gray-600 leading-relaxed text-sm sm:text-base"
                    itemProp="description"
                  >
                    {category.description}
                  </p>

                  {/* Project Count Badge */}
                  <div className="flex items-center justify-between">
                    <span 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-gray-100 text-gray-700"
                      itemProp="offers"
                      itemScope
                      itemType="https://schema.org/AggregateOffer"
                    >
                      <span itemProp="offerCount">{category.projects}</span>
                    </span>
                  </div>

                  {/* CTA Button */}
                  <button 
                    className="w-full mt-6 py-3 px-4 bg-gray-900 text-white rounded-lg font-medium transition-all duration-300 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 flex items-center justify-center space-x-2 group"
                    aria-label={`Explore ${category.title} - ${category.projects}`}
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>

                {/* Subtle hover effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/30 group-hover:to-indigo-50/20 transition-all duration-300 pointer-events-none -z-10"></div>
              </article>
            ))}
          </div>

          {/* SEO Schema structured data */}
          <script 
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "name": "Project Categories",
                "description": "Explore our comprehensive collection of project topics across various domains",
                "mainEntity": {
                  "@type": "ItemList",
                  "itemListElement": categories.map((category, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                      "@type": "Product",
                      "name": category.title,
                      "description": category.description,
                      "offers": {
                        "@type": "AggregateOffer",
                        "offerCount": category.projects.split('+')[0]
                      }
                    }
                  }))
                }
              })
            }}
          />
        </div>

        <style jsx global>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          /* Focus styles for accessibility */
          button:focus-visible,
          article:focus-within {
            outline: 2px solid #3b82f6;
            outline-offset: 2px;
          }

          /* Responsive text scaling */
          @media (max-width: 640px) {
            .text-3xl { font-size: 1.875rem; }
            .text-xl { font-size: 1.125rem; }
          }
        `}</style>
      </section>
    </div>
  );
};

export default ShopByCategory;