import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutUs() {
  return (
    <section className="py-24 lg:py-32 px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left - Text Content */}
          <div className="lg:col-span-7">
            <p className="text-[#C5A059] tracking-[0.2em] text-sm mb-6 uppercase">
              Our Philosophy
            </p>
            
            <h2 className="mb-8">
              Sustainably Sourced Ingredients.
            </h2>
            
            <div className="space-y-6 text-lg text-[#1A1A1A]/70">
              <p>
                At AURA, we believe that luxury and sustainability are not mutually exclusive. 
                Every ingredient in our fragrances is carefully sourced from ethical suppliers 
                who share our commitment to environmental stewardship.
              </p>
              
              <p>
                From the rose valleys of Bulgaria to the oud forests of Southeast Asia, we 
                work directly with local communities to ensure fair compensation and 
                sustainable harvesting practices.
              </p>
              
              <p>
                Our master perfumers spend years developing each fragrance, blending traditional 
                techniques with modern innovation to create scents that are both timeless and 
                contemporary.
              </p>
            </div>
            
            <button className="mt-8 border border-[#1A1A1A] text-[#1A1A1A] px-8 py-4 rounded-lg hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors">
              Learn More About Our Process
            </button>
          </div>
          
          {/* Right - Circular Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709662217618-83586dc9b777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGVyZnVtZSUyMGxhYm9yYXRvcnklMjBkaXN0aWxsZXJ5fGVufDF8fHx8MTc2OTk3MTQ1OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="AURA Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
