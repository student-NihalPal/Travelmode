import Link from 'next/link';
import { MapPin, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" />
              {/* Updated Brand Name */}
              <span className="font-bold text-xl tracking-tight">TravelMode</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/destinations" className="text-gray-700 hover:text-primary transition">Explore</Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-primary transition">Dashboard</Link>
            <Link href="/login" className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
              Sign In
            </Link>
          </div>

          <div className="md:hidden">
            <Menu className="h-6 w-6 text-gray-700" />
          </div>
        </div>
      </div>
    </nav>
  );
}