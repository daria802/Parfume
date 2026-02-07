import { Menu, Search, User, Heart, ShoppingBag } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-20 backdrop-blur-md bg-[#F5F2ED]/70 border-b border-[#1A1A1A]/10">
      <div className="max-w-[1440px] mx-auto h-full px-8 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-6">
          <button className="hover:opacity-60 transition-opacity">
            <Menu size={24} className="text-[#1A1A1A]" />
          </button>
          <button className="hover:opacity-60 transition-opacity">
            <Search size={24} className="text-[#1A1A1A]" />
          </button>
        </div>

        {/* Center - Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="tracking-[0.3em] text-2xl text-[#1A1A1A]">AURA</h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <button className="hover:opacity-60 transition-opacity">
            <User size={24} className="text-[#1A1A1A]" />
          </button>
          <button className="hover:opacity-60 transition-opacity">
            <Heart size={24} className="text-[#1A1A1A]" />
          </button>
          <button className="relative hover:opacity-60 transition-opacity">
            <ShoppingBag size={24} className="text-[#1A1A1A]" />
            <span className="absolute -top-2 -right-2 bg-[#C5A059] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
