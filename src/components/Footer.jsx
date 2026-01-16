import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Facebook, Instagram } from 'lucide-react';
const Footer = () => {
  return <footer id="contact" className="bg-[#0a0a0a] border-t border-[#d4af37]/20 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }}>
            <h3 className="font-cinzel text-2xl font-bold text-[#d4af37] mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-[#d4af37] mt-1 flex-shrink-0" />
                <span className="font-montserrat text-[#F5F5DC]/80">
                  121 b rue des maux, 7500 Tournai
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-[#d4af37] flex-shrink-0" />
                <a href="tel:+237698780137" className="font-montserrat text-[#F5F5DC]/80 hover:text-[#d4af37] transition-colors">
                  +32 491 37 95 54
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.1
        }} className="text-center">
            <h3 className="font-cinzel text-2xl font-bold text-[#d4af37] mb-4">Suivez notre page</h3>
            <div className="mb-6">
              <img src="https://horizons-cdn.hostinger.com/5cdf2d16-99e2-4e94-ab1d-750758a16d09/qrfacebook-uFvFh.png" alt="QR Code Facebook" className="w-32 h-32 mx-auto border-2 border-[#d4af37]/30 rounded-lg p-2" />
            </div>
            <p className="font-montserrat text-sm text-[#F5F5DC]/70">
              Scannez pour visiter notre page Facebook
            </p>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            <h3 className="font-cinzel text-2xl font-bold text-[#d4af37] mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300">
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-[#d4af37]/20 pt-8 text-center">
          <p className="font-montserrat text-sm text-[#F5F5DC]/60">
            © 2025 L'Impératrice. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;