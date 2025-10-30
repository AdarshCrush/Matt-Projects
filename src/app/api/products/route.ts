// import { NextResponse } from "next/server";
// import { searchClient, PRODUCTS_INDEX } from "@/lib/meilisearch/client";

// export async function GET(request: Request) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const page = parseInt(searchParams.get('page') || '1');
//     const limit = parseInt(searchParams.get('limit') || '50');
//     const sortBy = searchParams.get('sort') || 'created_at:desc';

//     const index = searchClient.index(PRODUCTS_INDEX);

//     const results = await index.search('', {
//       limit,
//       offset: (page - 1) * limit,
//       sort: [sortBy],
//       attributesToRetrieve: [
//         'id',
//         'title',
//         'body_html',
//         'handle',
//         'product_type',
//         'vendor',
//         'tags',
//         'status',
//         'images',
//         'created_at'
//       ]
//     });

//     return NextResponse.json({
//       products: results.hits,
//       total: results.estimatedTotalHits,
//       page,
//       totalPages: Math.ceil(results.estimatedTotalHits / limit),
//     });
//   } catch (error) {
//     console.error('Get products error:', error);
//     return NextResponse.json(
//       { error: 'Failed to fetch products' },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from 'next/server';
import { searchClient, PRODUCTS_INDEX } from '@/lib/meilisearch/client';

export async function GET() {
  try {
    const productsIndex = searchClient.index(PRODUCTS_INDEX);
    
    const results = await productsIndex.search('', {
      limit: 100,
      attributesToRetrieve: ['*'],
      sort: ['title:asc']
    });

    return NextResponse.json({
      success: true,
      products: results.hits,
      count: results.hits.length
    });

  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}