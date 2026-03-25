import { motion } from 'motion/react';
import { MapPin, Search, ArrowRight } from 'lucide-react';

export default function Locator() {
  return (
    <section id="locator" className="py-24 bg-drp-dark relative overflow-hidden">
      {/* Map Background Placeholder */}
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-luminosity grayscale">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
          alt="Map background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-drp-dark via-drp-dark/80 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <MapPin size={48} className="mx-auto text-drp-cherry mb-6" />
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-drp-cream mb-6">
            Find Your <span className="text-drp-cherry">Fix</span>
          </h2>
          <p className="text-drp-cream/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Craving the 23 flavors? Locate the nearest store carrying your favorite Dr Pepper products.
          </p>

          <div className="bg-drp-cream p-2 rounded-full flex items-center max-w-xl mx-auto shadow-2xl">
            <div className="pl-6 text-drp-dark/50">
              <Search size={24} />
            </div>
            <input 
              type="text" 
              placeholder="Enter Zip Code or City" 
              className="flex-1 bg-transparent border-none outline-none px-4 py-4 text-drp-dark font-bold text-lg placeholder:text-drp-dark/40 placeholder:font-normal"
            />
            <button className="bg-drp-cherry text-drp-cream px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-drp-burgundy transition-colors flex items-center gap-2">
              Search <ArrowRight size={18} />
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-4 text-drp-cream/50 text-sm font-bold uppercase tracking-widest">
            <span className="w-12 h-px bg-drp-cream/20" />
            Or
            <span className="w-12 h-px bg-drp-cream/20" />
          </div>

          <button className="mt-8 border-2 border-drp-cream/20 text-drp-cream px-8 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-drp-cream/10 transition-colors inline-block">
            Buy Online Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
