
import Filters from '@/components/shop/Filters';
import ProductGrid from '@/components/shop/ProductGrid';
import { searchClient } from '@/lib/meilisearch/client';
import { TOPICS_INDEX } from '@/lib/meilisearch/client';

export default async function ShopPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = searchParams?.q || '';
  const category = searchParams?.category || '';
  
  const { hits: products } = await searchClient.index(TOPICS_INDEX).search(query.toString(), {
    filter: category ? [`category = ${category.toString()}`] : undefined,
    limit: 12,
  });

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/4">
          <Filters />
        </div>
        <div className="md:w-3/4">
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}