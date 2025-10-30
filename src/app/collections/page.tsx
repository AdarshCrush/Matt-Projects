import Link from 'next/link';

async function getCollections() {
  const res = await fetch('http://localhost:3000/api/collections', {
    cache: 'no-store'
  });
  return res.json();
}

export default async function CollectionsPage() {
  const { collections, success } = await getCollections();

  if (!success || !collections) {
    return <div>Error loading collections</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Collections</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((collection: any) => (
          <Link
            key={collection.id}
            href={`/collections/${collection.handle}`}
            className="border rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">{collection.title}</h2>
            {collection.body_html && (
              <div 
                className="text-gray-600 text-sm"
                dangerouslySetInnerHTML={{ __html: collection.body_html }}
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}