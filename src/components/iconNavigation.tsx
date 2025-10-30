"use client";

import React from 'react';

const IconNavigationSection = () => {
  const categories = [
    {
      id: 'hardware',
      title: 'Hardware',
      image: '/images/i1.jpg',
      path: '/hardware'
    },
    {
      id: 'software',
      title: 'Software',
      image: '/images/i2.jpg',
      path: '/software'
    },
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      image: '/images/i3.jpeg',
      path: '/ai-machine-learning'
    },
    {
      id: 'matlab',
      title: 'Matlab',
      image: '/images/i4.jpg',
      path: '/matlab'
    },
    {
      id: 'academic',
      title: 'Academic',
      image: '/images/i2.jpg',
      path: '/academic'
    },
    {
      id: 'domain-based',
      title: 'Domain Based',
      image: '/images/i3.jpeg',
      path: '/domain-based'
    }
  ];

  return (
    <div className="w-full py-16 px-4"> {/* Reduced py-8 to py-4 */}
      <div className="max-w-7xl mx-auto">
        {/* Icon Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4"> {/* Reduced gap */}
          {categories.map((category) => {
            return (
              <a
                key={category.id}
                href={category.path}
                className="
                  bg-white
                  rounded-lg 
                  p-2 
                  text-center 
                  text-decoration-none
                  block
                "
              >
                {/* Image Container */}
                <div className="flex justify-center mb-2"> {/* Reduced mb-3 to mb-2 */}
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-full" 
                  />{/* Reduced image size */}
                </div>

                {/* Title */}
                <h3 className="
                  text-black
                  font-medium 
                  text-xs 
                  md:text-sm
                  leading-tight
                ">
                  {category.title}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IconNavigationSection;