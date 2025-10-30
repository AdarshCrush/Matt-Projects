import Image from 'next/image';

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    image: "/images/team1.jpg",
    bio: "With over 15 years in the fashion industry, Alex leads our vision for quality and design."
  },
  {
    name: "Maria Garcia",
    role: "Head Designer",
    image: "/images/team2.jpg",
    bio: "Maria's creative vision brings our collections to life with innovative yet timeless designs."
  },
  {
    name: "James Wilson",
    role: "Production Manager",
    image: "/images/team3.jpg",
    bio: "James ensures every product meets our exacting standards before it reaches you."
  },
  {
    name: "Sarah Chen",
    role: "Customer Experience",
    image: "/images/team4.jpg",
    bio: "Sarah and her team are dedicated to making your shopping experience exceptional."
  }
];

export default function Team() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Meet Our Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="relative h-64">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-1">{member.name}</h3>
              <p className="text-blue-600 mb-3">{member.role}</p>
              <p className="text-gray-600">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}