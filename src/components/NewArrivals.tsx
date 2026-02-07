import { ImageWithFallback } from './figma/ImageWithFallback';
import { Plus } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Midnight Oud',
    price: '$245',
    image: 'https://images.unsplash.com/photo-1768025719875-48ed072f3084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcGVyZnVtZSUyMGJvdHRsZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzY5OTcxNDU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['#Oud', '#Amber', '#Woody']
  },
  {
    id: 2,
    name: 'Velvet Rose',
    price: '$220',
    image: 'https://images.unsplash.com/photo-1763987300634-7b0822cbf390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3NlJTIwcGVyZnVtZSUyMGJvdHRsZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzY5OTcxNDU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['#Rose', '#Vanilla', '#Floral']
  },
  {
    id: 3,
    name: 'Golden Amber',
    price: '$260',
    image: 'https://images.unsplash.com/photo-1761329842950-f3551938e4da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJlciUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc2OTk3MTQ1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['#Amber', '#Spicy', '#Musk']
  }
];

export function NewArrivals() {
  return (
    <section className="py-24 lg:py-32 px-8">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="mb-16 text-center">The New Season.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group relative cursor-pointer"
            >
              {/* Product Image */}
              <div className="aspect-square mb-6 overflow-hidden rounded-lg relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Quick Add Button - Shows on Hover */}
                <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#F5F2ED] text-[#1A1A1A] px-6 py-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 shadow-lg">
                  <Plus size={18} />
                  Quick Add
                </button>
              </div>
              
              {/* Product Info */}
              <h3 className="mb-2">{product.name}</h3>
              <p className="text-[#C5A059] mb-3">{product.price}</p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-sm text-[#1A1A1A]/60 hover:text-[#C5A059] transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
