import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
const HeroSection = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/imperatrice-2-o4MPD.jpg" alt="Intérieur élégant du restaurant L'Impératrice" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 via-[#0a0a0a]/50 to-[#0a0a0a]/90"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }}>
          <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-[#d4af37] leading-tight">Bienvenue à L'Impératrice</h1>
        </motion.div>

        <motion.p initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="font-montserrat text-lg md:text-xl lg:text-2xl mb-12 text-[#F5F5DC] max-w-2xl mx-auto leading-relaxed">Découvrez une expérience culinaire d'exception dans une ambiance élégante et raffinée</motion.p>

        <motion.button initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={() => {
        const element = document.getElementById('reservation');
        if (element) element.scrollIntoView({
          behavior: 'smooth'
        });
      }} className="px-8 py-4 bg-[#d4af37] text-[#0a0a0a] font-montserrat font-semibold text-lg rounded-sm hover:bg-[#f5d76e] transition-all duration-300 shadow-lg hover:shadow-xl">
          Réserver une table
        </motion.button>
      </div>

      <motion.button initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 0.8,
      delay: 1
    }} onClick={scrollToMenu} className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-[#F5F5DC] hover:text-[#d4af37] transition-colors cursor-pointer">
        <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }}>
          <ChevronDown size={40} />
        </motion.div>
      </motion.button>
    </section>;
};
export default HeroSection;