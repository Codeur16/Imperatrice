import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };
  const navItems = [{
    label: 'Accueil',
    id: 'hero'
  }, {
    label: 'Menu',
    id: 'menu'
  }, {
    label: 'Réserver',
    id: 'reservation'
  }, {
    label: 'Contact',
    id: 'contact'
  }];
  return <motion.header initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.5
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 py-4 lg:py-6">
        <div className="flex items-center justify-between">
          <motion.div whileHover={{
          scale: 1.05
        }} className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img src="https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/img-20251125-wa0591-fT2O9.jpg" alt="L'Impératrice Logo" className="h-10 lg:h-12 w-auto" />
            <span className="font-cinzel text-xl lg:text-2xl font-bold text-[#d4af37]">
              L'Impératrice
            </span>
          </motion.div>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index) => <motion.button key={item.id} onClick={() => scrollToSection(item.id)} whileHover={{
            scale: 1.1
          }} whileTap={{
            scale: 0.95
          }} initial={{
            opacity: 0,
            y: -20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.1
          }} className="font-montserrat text-sm uppercase tracking-wider hover:text-[#d4af37] transition-colors duration-300">
                {item.label}
              </motion.button>)}
          </nav>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-[#F5F5DC] hover:text-[#d4af37] transition-colors">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && <motion.nav initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="lg:hidden mt-4 pt-4 border-t border-[#F5F5DC]/20">
            {navItems.map((item, index) => <motion.button key={item.id} onClick={() => scrollToSection(item.id)} initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: index * 0.1
        }} className="block w-full text-left py-3 font-montserrat text-sm uppercase tracking-wider hover:text-[#d4af37] transition-colors duration-300">
                {item.label}
              </motion.button>)}
          </motion.nav>}
      </div>
    </motion.header>;
};
export default Header;