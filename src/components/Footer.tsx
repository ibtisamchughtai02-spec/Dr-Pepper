import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-drp-dark text-drp-cream py-16 border-t border-drp-burgundy/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a href="#" className="font-display text-4xl tracking-wider uppercase text-drp-cream mb-6 block">
              Dr Pepper
            </a>
            <p className="text-drp-cream/60 text-sm mb-8 max-w-xs">
              The 23 flavor experience. Born in Waco, Texas in 1885. Still one of a kind.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-drp-cream/60 hover:text-drp-cherry transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-drp-cream/60 hover:text-drp-cherry transition-colors"><Twitter size={24} /></a>
              <a href="#" className="text-drp-cream/60 hover:text-drp-cherry transition-colors"><Facebook size={24} /></a>
              <a href="#" className="text-drp-cream/60 hover:text-drp-cherry transition-colors"><Youtube size={24} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-drp-gold">Products</h4>
            <ul className="space-y-4 text-drp-cream/70 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Dr Pepper Original</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dr Pepper Zero Sugar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dr Pepper Cherry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Strawberries & Cream</a></li>
              <li><a href="#" className="hover:text-white transition-colors">View All Flavors</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-drp-gold">Company</h4>
            <ul className="space-y-4 text-drp-cream/70 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-drp-gold">Support</h4>
            <ul className="space-y-4 text-drp-cream/70 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-drp-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-drp-cream/40">
          <p>&copy; {new Date().getFullYear()} Dr Pepper/Seven Up, Inc. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-drp-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-drp-cream transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-drp-cream transition-colors">Do Not Sell My Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
