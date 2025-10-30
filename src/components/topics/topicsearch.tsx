"use client";

import React from 'react';
import Link from 'next/link';
import { Topic } from '@/lib/meilisearch/indexes';

interface TopicSearchResultProps {
  topic: Topic;
}

const TopicSearchResult: React.FC<TopicSearchResultProps> = ({ topic }) => {
  return (
    <div className="p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <div className="flex justify-between items-center">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-800">{topic.title}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {topic.technology.slice(0, 2).map(tech => (
              <span key={tech} className="bg-gray-100 text-xs px-2 py-0.5 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <Link href={`/topics/${topic.id}`} passHref>
          <button className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
            View
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TopicSearchResult;