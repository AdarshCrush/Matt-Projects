import Image from 'next/image';

export default function OurStory() {
  return (
    <section className="mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative h-96 rounded-lg overflow-hidden">
          <Image
            src="/images/software.jpg"
            alt="Our Story"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Founded in 2010, we started as a small boutique specializing in handcrafted leather goods. 
            Our passion for quality and attention to detail quickly gained us a loyal following.
          </p>
          <p className="text-gray-600 mb-4">
            Today, we've grown into a premier destination for high-quality bags and accessories, 
            but we've never lost sight of our artisan roots. Each product still receives the same 
            careful attention it did when we were just starting out.
          </p>
          <p className="text-gray-600">
            We believe in sustainable practices, ethical sourcing, and creating products that last 
            a lifetime. Our mission is to provide you with beautiful, functional items that make 
            your everyday life easier and more stylish.
          </p>
        </div>
      </div>
    </section>
  );
}