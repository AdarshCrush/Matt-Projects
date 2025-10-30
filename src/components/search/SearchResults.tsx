import React from 'react';
import TopicCard from '../../components/topics/topiccard';
import { Topic } from '@/lib/meilisearch/indexes';

interface SearchResultsProps {
  results: Topic[];
}

const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="mt-8 text-center text-gray-500">
        <p>No topics found. Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 gap-4">
        {results.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;