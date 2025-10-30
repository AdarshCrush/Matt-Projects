import { MeiliSearch } from 'meilisearch';

// Only use this in server components or pass as props to client components
const host = process.env.NEXT_PUBLIC_MEILISEARCH_HOST;
const apiKey = process.env.NEXT_PUBLIC_MEILISEARCH_SEARCH_KEY;

export const searchClient = new MeiliSearch({
  host: host!,
  apiKey: apiKey!,
});