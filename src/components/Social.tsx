import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const posts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=600&auto=format&fit=crop', handle: '@drpepperfan' },
  { id: 2, image: 'https://images.unsplash.com/photo-1596803244618-8dbee441d70b?q=80&w=600&auto=format&fit=crop', handle: '@flavorseeker' },
  { id: 3, image: 'https://images.unsplash.com/photo-1527960471264-932f2efce667?q=80&w=600&auto=format&fit=crop', handle: '@23flavors' },
  { id: 4, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop', handle: '@sweetandbold' },
  { id: 5, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop', handle: '@drp_lifestyle' },
  { id: 6, image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?q=80&w=600&auto=format&fit=crop', handle: '@zero_hero' },
];

export default function Social() {
  return (
    <section id="culture" className="py-24 bg-drp-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter text-drp-dark">
              Join The <br />
              <span className="text-drp-cherry">Culture</span>
            </h2>
          </motion.div>
          
          <motion.a
            href="#"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 text-drp-dark font-bold uppercase tracking-widest hover:text-drp-cherry transition-colors"
          >
            <Instagram size={20} />
            Follow @DrPepper
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              <img 
                src={post.image} 
                alt={`Instagram post by ${post.handle}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-drp-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-drp-cream text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Instagram size={32} className="mx-auto mb-2" />
                  <span className="font-bold tracking-wider">{post.handle}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
