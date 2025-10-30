// app/api/configureMeiliSearch/route.ts
import { MeiliSearch } from 'meilisearch';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  // Check environment variables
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
    // More comprehensive settings configuration
    await client.index('products').updateSettings({
      sortableAttributes: ['rating', 'price', 'created_at'],
      searchableAttributes: ['name', 'description', 'brand', 'category'],
      filterableAttributes: ['category', 'brand', 'price', 'rating', 'stock'],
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
        message: 'MeiliSearch index configured successfully' 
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

// Handle other methods
export async function GET() {
  return NextResponse.json(
    { message: 'Use POST method to configure MeiliSearch' }, 
    { status: 405 }
  );
}