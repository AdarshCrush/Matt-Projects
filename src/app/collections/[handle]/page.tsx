import { notFound } from 'next/navigation';
import Link from 'next/link';

async function getCollectionData(handle: string) {
  const res = await fetch(`http://localhost:3000/api/collections/${handle}`, {
    cache: 'no-store'
  });
  return res.json();
}

export default async function CollectionPage({ params }: { params: { handle: string } }) {
  const { collection, products, success } = await getCollectionData(params.handle);

  if (!success || !collection) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{collection.title}</h1>
      
      {collection.body_html && (
        <div 
          className="prose mb-8"
          dangerouslySetInnerHTML={{ __html: collection.body_html }}
        />
      )}

      <h2 className="text-2xl font-semibold mb-4">
        Products ({products?.length || 0})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map((product: any) => (
          <div key={product.id} className="border rounded-lg p-4">
            {product.images?.[0] && (
              <img
                src={product.images[0].src}
                alt={product.title}
                className="w-full h-48 object-cover mb-4"
              />
            )}
            <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
            <p className="text-gray-600 mb-2">${product.variants?.[0]?.price}</p>
            <Link
              href={`/products/${product.handle}`}
              className="text-blue-600 hover:underline"
            >
              View Product
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}