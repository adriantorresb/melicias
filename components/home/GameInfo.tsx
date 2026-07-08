'use client';

import { motion } from 'framer-motion';
import { Users, Layers, Sparkles, PartyPopper } from 'lucide-react';

const steps = [
  {
    icon: Users,
    title: 'Añade jugadores',
    description: 'Registra a todos los participantes con su nombre',
  },
  {
    icon: Layers,
    title: 'Elige categorías',
    description: 'Selecciona los niveles de dificultad',
  },
  {
    icon: Sparkles,
    title: 'Roba cartas',
    description: 'Cada jugador roba una carta por turno',
  },
  {
    icon: PartyPopper,
    title: '¡Diviértete!',
    description: 'Completa los retos y disfruta',
  },
];

export function GameInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="py-8"
    >
      <h2 className="text-2xl font-bold text-center text-white mb-8">
        Cómo jugar
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
            className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-800/50 border border-gray-700"
          >
            <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center mb-4">
              <step.icon className="w-6 h-6 text-purple-400" />
            </div>
            <div className="text-sm font-bold text-purple-400 mb-2">
              Paso {index + 1}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-gray-400">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
