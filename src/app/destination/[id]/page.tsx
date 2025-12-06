import { destinations } from "@/lib/mockData";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DestinationDetail({ params }: Props) {
  const resolvedParams = await params;
  const city = destinations.find((d) => d.id === resolvedParams.id);

  if (!city) return notFound();

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Banner */}
      <div className="h-[40vh] w-full relative">
        <img src={city.image} className="w-full h-full object-cover" alt={city.name} />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold">{city.name}</h1>
            <p className="mt-4 text-xl max-w-2xl mx-auto">{city.description}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white p-6 rounded-xl shadow-lg flex justify-between items-center">
           <div>
             <h2 className="text-2xl font-bold">Explore {city.name}</h2>
             <p className="text-gray-500">{city.attractions.length} amazing attractions waiting for you</p>
           </div>
           <button className="bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700">
             Find Hotels
           </button>
        </div>

        {/* Attractions Section */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 border-l-4 border-primary pl-4">Top Attractions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {city.attractions.length > 0 ? (
              city.attractions.map((spot) => (
                <div key={spot.id} className="bg-white rounded-lg shadow overflow-hidden group hover:shadow-xl transition">
                  <div className="h-48 overflow-hidden">
                    <div className="h-full w-full bg-gray-300 flex items-center justify-center text-gray-500">
                      {/* Image placeholder since real URLs might break */}
                      Image of {spot.name}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-lg">{spot.name}</h4>
                    <span className="inline-block mt-2 px-2 py-1 text-xs font-semibold bg-gray-100 rounded-full text-gray-600">
                      {spot.category}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No attractions data available for this demo.</p>
            )}
          </div>
        </div>

        {/* Hotels Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 border-l-4 border-primary pl-4">Stay at {city.name}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {city.hotels.length > 0 ? (
              city.hotels.map((hotel) => (
                <div key={hotel.id} className="bg-white rounded-lg shadow-md border border-gray-100">
                  <div className="h-56 bg-gray-200"></div>
                  <div className="p-5">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-lg">{hotel.name}</h4>
                      <div className="flex items-center bg-green-50 px-2 py-1 rounded text-green-700">
                        <Star className="w-4 h-4 mr-1 fill-current" />
                        <span className="text-sm font-bold">{hotel.rating}</span>
                      </div>
                    </div>
                    <p className="mt-4 text-2xl font-bold text-gray-900">₹{hotel.price} <span className="text-sm text-gray-500 font-normal">/night</span></p>
                    <button className="mt-4 w-full block text-center border border-primary text-primary py-2 rounded hover:bg-primary hover:text-white transition">
                      View Details
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No hotel data available for this demo.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}