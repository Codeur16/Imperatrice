import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Heart, Award } from 'lucide-react';

const TeamSection = () => {
  return (
    <section id="team" className="py-20 lg:py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold text-[#d4af37] mb-4">
            Notre Équipe
          </h2>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mb-6"></div>
          <p className="font-montserrat text-lg text-[#F5F5DC]/80 max-w-2xl mx-auto">
            Des professionnels passionnés dédiés à votre expérience culinaire
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#d4af37]">
              <ChefHat className="text-[#d4af37]" size={40} />
            </div>
            <h3 className="font-cinzel text-2xl font-semibold text-[#d4af37] mb-3">
              Excellence Culinaire
            </h3>
            <p className="font-montserrat text-[#F5F5DC]/70 leading-relaxed">
              Notre chef et son équipe créent des plats exceptionnels avec passion et créativité
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#d4af37]">
              <Heart className="text-[#d4af37]" size={40} />
            </div>
            <h3 className="font-cinzel text-2xl font-semibold text-[#d4af37] mb-3">
              Service Attentionné
            </h3>
            <p className="font-montserrat text-[#F5F5DC]/70 leading-relaxed">
              Notre équipe de salle vous accueille avec chaleur et professionnalisme
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#d4af37]">
              <Award className="text-[#d4af37]" size={40} />
            </div>
            <h3 className="font-cinzel text-2xl font-semibold text-[#d4af37] mb-3">
              Expérience Premium
            </h3>
            <p className="font-montserrat text-[#F5F5DC]/70 leading-relaxed">
              Chaque détail est pensé pour vous offrir une expérience gastronomique inoubliable
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;