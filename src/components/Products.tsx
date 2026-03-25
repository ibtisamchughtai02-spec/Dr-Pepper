import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const flavors = [
  {
    id: 'original',
    name: 'Original',
    tagline: 'The One & Only',
    color: 'bg-drp-burgundy',
    textColor: 'text-drp-cream',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop', // Placeholder for can
    notes: ['Cherry', 'Licorice', 'Amaretto', 'Vanilla'],
    calories: 150,
  },
  {
    id: 'zero',
    name: 'Zero Sugar',
    tagline: 'Zero Sugar, Infinite Flavor',
    color: 'bg-black',
    textColor: 'text-drp-cream',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=800&auto=format&fit=crop', // Placeholder
    notes: ['Bold', 'Smooth', 'Complex', 'Zero Sugar'],
    calories: 0,
  },
  {
    id: 'cherry',
    name: 'Cherry',
    tagline: 'A Kiss of Cherry',
    color: 'bg-drp-cherry',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop', // Placeholder
    notes: ['Rich Cherry', 'Classic 23', 'Sweet', 'Tart'],
    calories: 160,
  },
  {
    id: 'cream',
    name: 'Strawberries & Cream',
    tagline: 'Smooth & Sweet',
    color: 'bg-pink-600',
    textColor: 'text-white',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop', // Placeholder
    notes: ['Strawberry', 'Cream', 'Vanilla', 'Smooth'],
    calories: 150,
  }
];

export default function Products() {
  return (
    <section id="flavors" className="py-24 bg-drp-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-drp-dark">
              Explore The <br />
              <span className="text-drp-cherry">Lineup</span>
            </h2>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-drp-dark/70 max-w-sm font-medium"
          >
            From the classic 23 flavors to bold new twists, find the perfect match for your vibe.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden ${flavor.color} aspect-[3/4] flex flex-col justify-end p-6 cursor-pointer`}
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
              
              {/* Product Image Placeholder */}
              <div className="absolute inset-0 w-full h-full z-0 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2">
                <img 
                  src={flavor.image} 
                  alt={`${flavor.name} flavor`} 
                  className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
                {/* Simulated Can Shape for visual interest */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-64 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center rotate-[-5deg] group-hover:rotate-0 transition-all duration-500">
                  <span className="font-display text-3xl text-white/50 -rotate-90 tracking-widest">{flavor.name}</span>
                </div>
              </div>

              {/* Content */}
              <div className={`relative z-20 ${flavor.textColor} transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500`}>
                <div className="mb-4">
                  <p className="text-xs font-bold tracking-widest uppercase opacity-80 mb-1">{flavor.tagline}</p>
                  <h3 className="font-display text-4xl uppercase tracking-tight leading-none">{flavor.name}</h3>
                </div>
                
                {/* Reveal on hover content */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {flavor.notes.map(note => (
                      <span key={note} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border border-current/30 backdrop-blur-md">
                        {note}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-current/20 pt-4 mt-4">
                    <span className="text-sm font-medium">{flavor.calories} Calories</span>
                    <button className="flex items-center gap-1 text-sm font-bold uppercase tracking-wider hover:opacity-80 transition-opacity">
                      Explore <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
