export default function Stats() {
  return (
    <section className="mb-16 bg-blue-600 text-white p-12 rounded-lg">
      <h2 className="text-3xl font-bold mb-8 text-center">By The Numbers</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <p className="text-4xl font-bold mb-2">12+</p>
          <p className="text-lg">Years in Business</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">50K+</p>
          <p className="text-lg">Happy Customers</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">100%</p>
          <p className="text-lg">Satisfaction Guarantee</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">5/5</p>
          <p className="text-lg">Average Rating</p>
        </div>
      </div>
    </section>
  );
}