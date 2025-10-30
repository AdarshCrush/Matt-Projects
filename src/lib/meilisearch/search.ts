import { searchClient } from '../../lib/meilisearch/client';
import { TOPICS_INDEX } from '../../lib/meilisearch/indexes';
import { Topic } from '../../lib/meilisearch/indexes';

type SearchOptions = {
  limit?: number;
  offset?: number;
  sort?: string[];
  attributesToRetrieve?: string[];
};

export const searchTopics = async (
  query: string,
  filters: string = '',
  options: SearchOptions = {}
): Promise<{
  hits: Topic[];
  estimatedTotalHits: number;
}> => {
  try {
    const index = searchClient.index<Topic>(TOPICS_INDEX);

    const searchParams = {
      filter: filters || undefined,
      attributesToRetrieve:
        options.attributesToRetrieve || [
          'id',
          'title',
          'description',
          'technology',
          'status',
          'createdAt',
          'imageUrl',
        ],
      limit: options.limit ?? 20,
      offset: options.offset ?? 0,
      sort: options.sort ?? ['createdAt:desc'],
    };

    const results = await index.search(query, searchParams);

    return {
      hits: results.hits,
      estimatedTotalHits: results.estimatedTotalHits ?? results.hits.length,
    };
  } catch (error: any) {
    console.error('Search error:', error.message || error);
    return {
      hits: [],
      estimatedTotalHits: 0,
    };
  }
};
