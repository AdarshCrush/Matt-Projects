// components/TopicDetails.tsx
'use client';

import React from 'react';
import { Topic } from '@/lib/meilisearch/indexes';
import { useRouter } from 'next/navigation';

interface TopicDetailsProps {
  topic: Topic;
  onClose?: () => void;
  isModal?: boolean;
}

const TopicDetails: React.FC<TopicDetailsProps> = ({ topic, onClose, isModal = false }) => {
  const router = useRouter();
  
  // Color definitions (same as your HeroSection)
  const colors = {
    primary: '#FFFFFF',
    secondary: '#D6D8E7',
    accent: '#FFAA00',
    dark: '#0B097F',
  };

  const techArray = Array.isArray(topic.technology)
    ? topic.technology
    : topic.technology
      ? [topic.technology]
      : [];

  return (
    <div className={`${isModal ? 'fixed inset-0 z-50 overflow-y-auto' : ''}`}>
      {isModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}
      
      <div className={`${isModal ? 'relative mx-auto my-8 max-w-4xl' : ''}`}>
        <div 
          className={`bg-white rounded-xl shadow-2xl overflow-hidden ${isModal ? 'max-h-[90vh] overflow-y-auto' : ''}`}
          style={{ borderColor: colors.accent, borderWidth: isModal ? '2px' : '0' }}
        >
          {/* Header */}
          <div className="relative">
            {/* Placeholder for image - you can replace with actual image from your data */}
            <div className="h-64 bg-gray-200 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                <h1 className="text-3xl font-bold text-white">{topic.title}</h1>
              </div>
            </div>
            
            {isModal && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                style={{ color: colors.dark }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Technology Tags */}
            <div className="flex flex-wrap gap-2">
              {techArray.map(tech => (
                <span 
                  key={tech} 
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{ backgroundColor: colors.accent, color: 'white' }}
                >
                  {tech}
                </span>
              ))}
            </div>
            
            {/* Description */}
            <div className="prose max-w-none">
              <p className="text-gray-700">{topic.description}</p>
              
              {/* Additional details placeholder */}
              {topic.description.length < 200 && (
                <>
                  <h3 className="text-xl font-semibold mt-6 mb-3" style={{ color: colors.dark }}>Project Details</h3>
                  <p className="text-gray-700">
                    This project was created on {new Date(topic.createdAt).toLocaleDateString()}. 
                    The current status is <span className="font-medium" style={{ color: colors.accent }}>{topic.status}</span>.
                  </p>
                  
                  <h3 className="text-xl font-semibold mt-6 mb-3" style={{ color: colors.dark }}>Technical Implementation</h3>
                  <p className="text-gray-700">
                    The implementation leverages cutting-edge technologies to deliver optimal performance. 
                    The architecture follows modern best practices for scalability and maintainability.
                  </p>
                </>
              )}
            </div>
          </div>
          
          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Created: {new Date(topic.createdAt).toLocaleDateString()}
            </div>
            
            {!isModal && (
              <button
                onClick={() => router.back()}
                className="px-4 py-2 rounded-lg font-medium transition-colors"
                style={{ backgroundColor: colors.accent, color: 'white' }}
              >
                Back to Search
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetails;