'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { X } from 'lucide-react';

const genderLabels = {
  male: 'Él',
  female: 'Ella',
  other: 'Otro',
};

const genderColors = {
  male: 'bg-blue-500/20 text-blue-400',
  female: 'bg-pink-500/20 text-pink-400',
  other: 'bg-purple-500/20 text-purple-400',
};

export function PlayerList() {
  const players = useGameStore((state) => state.players);
  const removePlayer = useGameStore((state) => state.removePlayer);

  if (players.length === 0) {
    return (
      <p className="text-center text-gray-500 py-4">
        No hay jugadores añadidos
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {players.map((player) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700"
          >
            <div className="flex items-center gap-3">
              <span className="text-white font-medium">{player.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${genderColors[player.gender]}`}
              >
                {genderLabels[player.gender]}
              </span>
            </div>
            <button
              onClick={() => removePlayer(player.id)}
              className="p-1 rounded hover:bg-gray-700 text-gray-400 hover:text-red-400 transition-colors"
              aria-label={`Eliminar ${player.name}`}
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
