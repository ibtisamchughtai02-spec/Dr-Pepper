import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Story() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="story" ref={containerRef} className="relative py-32 bg-drp-burgundy overflow-hidden flex items-center min-h-[80vh]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-multiply">
        <motion.div style={{ y: y1 }} className="absolute top-0 left-10 w-64 h-64 bg-drp-cherry rounded-full blur-3xl" />
        <motion.div style={{ y: y2 }} className="absolute bottom-0 right-10 w-96 h-96 bg-drp-dark rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            style={{ opacity, scale }}
            className="text-drp-cream max-w-xl"
          >
            <span className="text-drp-gold font-bold tracking-widest uppercase text-sm mb-4 block">
              Since 1885
            </span>
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter leading-[0.9] mb-8">
              A Blend of <br />
              <span className="text-drp-cherry">23 Flavors</span>
            </h2>
            <p className="text-lg md:text-xl text-drp-cream/80 mb-6 font-medium leading-relaxed">
              Dr Pepper isn't just a soda. It's an experience. A carefully guarded secret recipe born in Waco, Texas, that defies categorization.
            </p>
            <p className="text-drp-cream/60 mb-10 leading-relaxed">
              It's not a cola. It's not a root beer. It's a complex, bold, and entirely unique blend of 23 fruit flavors. It's the taste of those who dare to be different.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="font-display text-4xl text-drp-gold">23</span>
                <span className="text-xs uppercase tracking-widest text-drp-cream/50">Flavors</span>
              </div>
              <div className="w-px h-12 bg-drp-cream/20" />
              <div className="flex flex-col">
                <span className="font-display text-4xl text-drp-gold">1885</span>
                <span className="text-xs uppercase tracking-widest text-drp-cream/50">Est.</span>
              </div>
              <div className="w-px h-12 bg-drp-cream/20" />
              <div className="flex flex-col">
                <span className="font-display text-4xl text-drp-gold">1</span>
                <span className="text-xs uppercase tracking-widest text-drp-cream/50">Of a Kind</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Element */}
          <div className="relative h-[600px] w-full hidden lg:block">
            <motion.div
              style={{ y: y2 }}
              className="absolute top-10 right-0 w-3/4 h-3/4 bg-drp-dark/40 rounded-3xl backdrop-blur-sm border border-drp-cream/10 overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1000&auto=format&fit=crop" 
                alt="Vintage Dr Pepper vibe" 
                className="w-full h-full object-cover opacity-50 mix-blend-luminosity"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              style={{ y: y1 }}
              className="absolute bottom-10 left-0 w-2/3 h-2/3 bg-drp-cherry/20 rounded-3xl backdrop-blur-md border border-drp-cherry/30 overflow-hidden shadow-2xl flex items-center justify-center"
            >
              <div className="font-display text-[12rem] text-drp-cream/10 leading-none select-none">
                23
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
