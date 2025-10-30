"use client";

import React from 'react';
import Link from 'next/link';

interface Topic {
  id: string;
  title: string;
  description: string;
  technology: string[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
}

interface TopicCardProps {
  topic: Topic;
  compact?: boolean;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, compact = false }) => {
  if (compact) {
    return (
      <div className="flex justify-between items-center w-full">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-800 truncate">{topic.title}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {topic.technology.slice(0, 2).map(tech => (
              <span key={tech} className="bg-gray-100 text-xs px-2 py-0.5 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <Link href={`/topics/${topic.id}`} passHref>
          <button className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors whitespace-nowrap">
            View
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg mb-1">{topic.title}</h3>
          <Link href={`/topics/${topic.id}`} passHref>
            <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
              View
            </button>
          </Link>
        </div>
        <p className="text-gray-600 text-sm mb-2 line-clamp-3">{topic.description}</p>
        <div className="flex flex-wrap gap-1 mb-2">
          {topic.technology.map(tech => (
            <span key={tech} className="bg-gray-100 text-xs px-2 py-1 rounded">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span className={`px-2 py-1 text-xs rounded ${
            topic.status === 'published' ? 'bg-green-100 text-green-800' :
            topic.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {topic.status}
          </span>
          <span className="text-xs text-gray-400">
            {new Date(topic.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopicCard;