import React from 'react';
import { motion } from 'framer-motion';

const CallToAction = () => {
  return (
    <motion.div
      className='text-xl font-bold text-[#d4af37] leading-8 w-full'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <h2>Réservez votre table dès maintenant</h2>
    </motion.div>
  );
};

export default CallToAction;