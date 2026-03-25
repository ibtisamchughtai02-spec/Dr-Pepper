import { motion } from 'motion/react';
import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-32 bg-drp-burgundy relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_50%_50%,_var(--color-drp-cherry)_0%,_transparent_70%)] blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-drp-dark/40 backdrop-blur-xl border border-drp-cream/10 p-12 md:p-20 rounded-[3rem] shadow-2xl"
        >
          <Mail size={48} className="mx-auto text-drp-gold mb-8" />
          <h2 className="font-display text-5xl md:text-6xl uppercase tracking-tighter text-drp-cream mb-4">
            Join The <span className="text-drp-gold">Flavor Club</span>
          </h2>
          <p className="text-drp-cream/80 text-lg md:text-xl mb-10 max-w-xl mx-auto font-medium">
            Get exclusive drops, early access to new flavors, and members-only merch. No spam, just the good stuff.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="flex-1 bg-drp-cream/10 border border-drp-cream/20 rounded-full px-8 py-4 text-drp-cream placeholder:text-drp-cream/50 outline-none focus:border-drp-gold transition-colors font-medium text-lg"
            />
            <button 
              type="submit"
              className="bg-drp-gold text-drp-dark px-10 py-4 rounded-full font-bold uppercase tracking-wide hover:bg-white transition-colors whitespace-nowrap"
            >
              Sign Me Up
            </button>
          </form>
          
          <p className="text-drp-cream/40 text-xs mt-6 max-w-md mx-auto">
            By signing up, you agree to our Terms of Service and Privacy Policy. You can unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
