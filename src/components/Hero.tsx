import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Fizz animation state
  const [bubbles, setBubbles] = useState<{ id: number; left: string; size: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate random bubbles
    const newBubbles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 15 + 5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-drp-dark flex items-center justify-center">
      {/* Background Image / Video Placeholder */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-drp-dark/80 via-drp-burgundy/40 to-drp-dark/90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=2070&auto=format&fit=crop" 
          alt="Dark fizzy background" 
          className="w-full h-full object-cover opacity-60"
        />
      </motion.div>

      {/* Fizz Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute bottom-0 rounded-full bg-drp-cherry/40 blur-[1px]"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            animate={{
              y: ['100vh', '-10vh'],
              x: ['0px', `${Math.random() * 40 - 20}px`, `${Math.random() * 40 - 20}px`],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <span className="inline-block py-1 px-3 rounded-full border border-drp-gold/50 text-drp-gold text-xs font-bold tracking-widest uppercase mb-6 bg-drp-dark/50 backdrop-blur-sm">
            The 23 Flavor Experience
          </span>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] text-drp-cream uppercase tracking-tighter drop-shadow-2xl">
            There's Nothing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-drp-cherry via-red-500 to-drp-gold">Like It.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-drp-cream/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
        >
          Bold, mysterious, and unapologetically unique. Dive into the complex blend of 23 flavors that define a generation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#flavors"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-drp-dark bg-drp-cream rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto uppercase tracking-wide"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-drp-cream to-white"></span>
            <span className="relative flex items-center gap-2">
              Find Your Flavor
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <a
            href="#locator"
            className="inline-flex items-center justify-center px-8 py-4 font-bold text-drp-cream border-2 border-drp-cream/30 rounded-full hover:bg-drp-cream/10 transition-colors w-full sm:w-auto uppercase tracking-wide"
          >
            Shop Now
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-drp-cream/50 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-drp-cream/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
