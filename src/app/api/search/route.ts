import { NextResponse } from 'next/server';
import { searchTopics } from '../../../lib/meilisearch/search';
import { initializeSearch } from '../../../lib/meilisearch/initSearch';

export async function GET(request: Request) {
  try {
    await initializeSearch();

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const filters = searchParams.get('filters') || '';

    const results = await searchTopics(query, filters);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json(
      { error: 'Search failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}