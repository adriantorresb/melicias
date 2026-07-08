'use client';

import { motion } from 'framer-motion';

export function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center py-12"
    >
      <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
        Melicias
      </h1>
      <p className="mt-4 text-xl text-gray-400">
        El juego de cartas que pondrá a prueba tus límites
      </p>
    </motion.div>
  );
}
