import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#F5F2ED] py-16 px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Newsletter Section */}
        <div className="border-b border-[#F5F2ED]/20 pb-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="mb-4 text-[#F5F2ED]">Join the Inner Circle</h3>
            <p className="text-[#F5F2ED]/70 mb-6">
              Be the first to discover new fragrances, exclusive offers, and insider stories.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address"
                className="flex-1 px-6 py-3 rounded-lg bg-[#F5F2ED]/10 border border-[#F5F2ED]/20 text-[#F5F2ED] placeholder:text-[#F5F2ED]/40 focus:outline-none focus:border-[#C5A059]"
              />
              <button className="bg-[#C5A059] text-[#1A1A1A] px-8 py-3 rounded-lg hover:bg-[#C5A059]/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Shop */}
          <div>
            <h4 className="mb-4 text-[#C5A059] uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Collections</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Gift Sets</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-[#C5A059] uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">About Us</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Our Story</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Sustainability</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-[#C5A059] uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-[#C5A059] uppercase tracking-wider text-sm">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-[#F5F2ED]/70 hover:text-[#C5A059] transition-colors">
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F5F2ED]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#F5F2ED]/60 text-sm">
            © 2026 AURA Artisanal Perfumery. All rights reserved.
          </p>
          <p className="text-[#F5F2ED]/60 text-sm">
            Crafted with care in Paris, France.
          </p>
        </div>
      </div>
    </footer>
  );
}
