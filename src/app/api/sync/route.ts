// src/app/api/sync/route.ts
import { NextResponse } from 'next/server';
import { syncShopifyToMeilisearch } from '@/lib/shopify/sync-to-meilisearch';
import { setupAllIndexes } from '@/lib/meilisearch/indexes';

export async function POST(request: Request) {
  try {
    console.log('🔍 Sync API Called');
    const { searchParams } = new URL(request.url);
    const setupOnly = searchParams.get('setup') === 'true';

    // Debug environment
    console.log('Environment Check:');
    console.log('- SHOPIFY_STORE_DOMAIN:', process.env.SHOPIFY_STORE_DOMAIN);
    console.log('- SHOPIFY_ACCESS_TOKEN:', process.env.SHOPIFY_ACCESS_TOKEN ? '***' + process.env.SHOPIFY_ACCESS_TOKEN.slice(-4) : 'MISSING');
    console.log('- NODE_ENV:', process.env.NODE_ENV);

    if (setupOnly) {
      console.log('⚙️ Setting up MeiliSearch indexes only...');
      await setupAllIndexes();
      return NextResponse.json({ 
        success: true, 
        message: 'MeiliSearch indexes configured successfully' 
      });
    }

    console.log('🔄 Starting full Shopify to MeiliSearch sync...');
    const results = await syncShopifyToMeilisearch();
    
    return NextResponse.json({
      success: true,
      message: 'Sync completed successfully',
      data: results
    });

  } catch (error: any) {
    console.error('❌ Sync API Error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Sync failed',
        message: error.message,
        details: 'Check Shopify store domain and access token'
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  const envStatus = {
    SHOPIFY_STORE_DOMAIN: process.env.SHOPIFY_STORE_DOMAIN || '❌ Not set',
    SHOPIFY_ACCESS_TOKEN: process.env.SHOPIFY_ACCESS_TOKEN ? '✅ Set' : '❌ Not set',
    NODE_ENV: process.env.NODE_ENV,
  };

  return NextResponse.json({
    success: true,
    message: 'Sync API is ready',
    environment: envStatus,
    endpoints: {
      setup: 'POST /api/sync?setup=true',
      sync: 'POST /api/sync'
    }
  });
}