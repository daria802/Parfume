import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="pt-20 min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left Side - Typography */}
      <div className="flex flex-col justify-center px-8 lg:px-16 py-24 lg:py-32">
        <div className="max-w-xl">
          <p className="text-[#C5A059] tracking-[0.2em] text-sm mb-6 uppercase">
            Artisanal Perfumery
          </p>
          
          <h1 className="mb-8 leading-[1.1]">
            Scents That<br />Define Your<br />Soul.
          </h1>
          
          <p className="text-lg mb-12 text-[#1A1A1A]/70 max-w-md">
            Discover fragrances crafted from rare, sustainably sourced ingredients. Each bottle tells a story of artistry and devotion.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#1A1A1A] text-[#F5F2ED] px-8 py-4 rounded-lg hover:bg-[#1A1A1A]/90 transition-colors">
              Explore Collection
            </button>
            <button className="border border-[#1A1A1A] text-[#1A1A1A] px-8 py-4 rounded-lg hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors">
              Take the Scent Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Hero Image */}
      <div className="relative h-[600px] lg:h-auto overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1739965722933-df3bb145246f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZHJhbWF0aWMlMjBsaWdodGluZ3xlbnwxfHx8fDE3Njk5NzE0NTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="AURA Signature Perfume Bottle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#F5F2ED]/20" />
      </div>
    </section>
  );
}
