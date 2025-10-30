// src/app/api/products/search/route.ts
import { NextResponse } from "next/server";
import { searchClient, PRODUCTS_INDEX } from "@/lib/meilisearch/client";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const productType = searchParams.get('product_type');
    const vendor = searchParams.get('vendor');
    const status = searchParams.get('status');

    const index = searchClient.index(PRODUCTS_INDEX);

    // Build filters
    const filters = [];
    if (productType) filters.push(`product_type = "${productType}"`);
    if (vendor) filters.push(`vendor = "${vendor}"`);
    if (status) filters.push(`status = "${status}"`);

    const searchResults = await index.search(query, {
      limit,
      offset: (page - 1) * limit,
      filter: filters.length > 0 ? filters.join(' AND ') : undefined,
      attributesToRetrieve: [
        'id',
        'title',
        'body_html',
        'handle',
        'product_type',
        'vendor',
        'tags',
        'status',
        'images',
        'created_at'
      ],
      attributesToHighlight: ['title', 'body_html', 'tags'],
      sort: query ? undefined : ['created_at:desc'],
    });

    return NextResponse.json({
      products: searchResults.hits,
      total: searchResults.estimatedTotalHits,
      page,
      totalPages: Math.ceil(searchResults.estimatedTotalHits / limit),
      query,
    });
  } catch (error) {
    console.error('Product search error:', error);
    return NextResponse.json(
      { error: 'Failed to search products' },
      { status: 500 }
    );
  }
}