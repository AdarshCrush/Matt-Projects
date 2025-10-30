"use client";


import React from 'react';
import Image from 'next/image';

const JewelryCollection: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Title positioned top left */}
      <h1 
        className="mb-6 text-left"
        style={{
          fontFamily: 'quiche-sans, sans-serif',
          fontSize: '38px',
          lineHeight: '48px',
          fontWeight: 400,
          margin: '0px',
          color: 'rgb(34, 31, 32)',
          whiteSpace: 'pre-wrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden'
        }}
      >
        Choose what fits your style from our exquisite collections
      </h1>

      {/* Description and button positioned below title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
        <p 
          className="max-w-2xl"
          style={{
            fontSize: '18px',
            fontWeight: 300,
            lineHeight: '22px'
          }}
        >
          Blending tradition with modernity. We set the standard for the ultimate in Diamond Jewellery.
        </p>
        
        <button className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-gray-600 text-gray-700 hover:bg-gray-50 transition-colors duration-200 whitespace-nowrap">
          <span>View Collections</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17"/>
          </svg>
        </button>
      </div>

      {/* Image container with proper overlapping */}
      <div className="relative w-full" style={{ height: '600px' }}>
        {/* Large central portrait image (BASE LAYER) */}
        <div className="absolute inset-0 flex justify-center z-0">
          <div className="relative w-full max-w-[400px] h-full">
            <Image
              src="/path-to-your-large-portrait-image.jpg"
              alt="Model wearing diamond jewelry"
              fill
              className="rounded-lg object-cover"
              priority
            />
          </div>
        </div>

        {/* Left landscape image (TOP LAYER - overlaps bottom left) */}
        <div className="absolute left-0 bottom-0 z-20 hidden md:block" 
          style={{ 
            width: '300px', 
            height: '200px',
            transform: 'translateY(20%) translateX(-20%)'
          }}>
          <Image
            src="/path-to-your-landscape-image.jpg"
            alt="Diamond necklace collection"
            fill
            className="rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Right portrait image (TOP LAYER - overlaps center right) */}
        <div className="absolute right-0 top-1/2 z-20 hidden lg:block" 
          style={{ 
            width: '200px', 
            height: '300px',
            transform: 'translateY(-50%) translateX(20%)'
          }}>
          <Image
            src="/path-to-your-small-portrait-image.jpg"
            alt="Diamond earrings"
            fill
            className="rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>

      {/* Mobile layout - stacked below main image */}
      <div className="md:hidden mt-8 grid grid-cols-2 gap-4">
        <div className="relative w-full h-[200px]">
          <Image
            src="/path-to-your-landscape-image.jpg"
            alt="Diamond necklace collection"
            fill
            className="rounded-lg shadow-lg object-cover"
          />
        </div>
        <div className="relative w-full h-[300px]">
          <Image
            src="/path-to-your-small-portrait-image.jpg"
            alt="Diamond earrings"
            fill
            className="rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default JewelryCollection;