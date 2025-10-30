
import OurStory from '@/components/about/OurStory';
import Stats from '@/components/about/Stats';
import Team from '@/components/about/Team';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto py-12 mt-10 px-4 sm:px-6 lg:px-8">
      <OurStory />
      <Team />
      <Stats />
      
      {/* Call to Action */}
      <section className="mt-16 bg-gray-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to shop with us?</h2>
        <Link 
          href="/shop"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
        >
          Visit Our Shop
        </Link>
      </section>
    </div>
  );
}