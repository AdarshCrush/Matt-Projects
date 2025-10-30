// app/api/configureMeiliSearch/route.ts
import { MeiliSearch } from 'meilisearch';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  if (!process.env.MEILI_HOST || !process.env.MEILI_MASTER_KEY) {
    return NextResponse.json(
      { error: 'Missing MeiliSearch configuration' }, 
      { status: 500 }
    );
  }

  const client = new MeiliSearch({
    host: process.env.MEILI_HOST,
    apiKey: process.env.MEILI_MASTER_KEY,
  });

  try {
    await client.index('topics').updateSettings({
      sortableAttributes: ['created_at', 'views', 'likes'],
      searchableAttributes: ['title', 'content', 'author', 'tags'],
      filterableAttributes: ['category', 'tags', 'author', 'status'],
      displayedAttributes: ['*'],
      rankingRules: [
        'words',
        'typo',
        'proximity',
        'attribute',
        'sort',
        'exactness'
      ]
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'MeiliSearch topics index configured successfully' 
      }, 
      { status: 200 }
    );
  } catch (error: any) {
    console.error('MeiliSearch configuration error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Failed to configure MeiliSearch' 
      }, 
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Use POST method to configure MeiliSearch' }, 
    { status: 405 }
  );
}