import React from 'react';
import { motion } from 'framer-motion';

const WelcomeMessage = () => {
  return (
    <motion.div
      className='text-sm text-[#F5F5DC] leading-5 w-full'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <p>Bienvenue à L'Impératrice - Un restaurant d'exception</p>
    </motion.div>
  );
};

export default WelcomeMessage;