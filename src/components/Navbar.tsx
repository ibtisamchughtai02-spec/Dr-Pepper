import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Flavors', href: '#flavors' },
    { name: 'Story', href: '#story' },
    { name: 'Quiz', href: '#quiz' },
    { name: 'Culture', href: '#culture' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-drp-dark/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-display text-3xl tracking-wider text-drp-cream uppercase">
          Dr Pepper
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-drp-cream/80 hover:text-drp-gold font-medium transition-colors text-sm uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center space-x-4">
          <a
            href="#locator"
            className="hidden md:flex items-center space-x-2 bg-drp-cherry text-drp-cream px-5 py-2.5 rounded-full font-bold uppercase tracking-wide hover:bg-drp-cherry/90 transition-colors"
          >
            <ShoppingBag size={18} />
            <span>Shop Now</span>
          </a>
          
          <button
            className="md:hidden text-drp-cream p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-drp-dark border-t border-drp-burgundy/30 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-drp-cream text-2xl font-display uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#locator"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center space-x-2 bg-drp-cherry text-drp-cream px-6 py-4 rounded-full font-bold uppercase tracking-wide mt-4"
              >
                <ShoppingBag size={20} />
                <span>Shop Now</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
