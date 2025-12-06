import Hero from "@/components/Hero";
import Link from "next/link";
import { destinations } from "@/lib/mockData";

export default function Home() {
  return (
    <div>
      <Hero />
      
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Popular Destinations</h2>
            <p className="text-gray-500 mt-2">Explore the most visited cities in India</p>
          </div>
          <Link href="/destinations" className="text-primary font-medium hover:underline">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((city) => (
            <Link key={city.id} href={`/destinations/${city.id}`} className="group">
              <div className="relative h-64 rounded-xl overflow-hidden shadow-md">
                <img 
                  src={city.image} 
                  alt={city.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                  <h3 className="text-white text-xl font-bold">{city.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}