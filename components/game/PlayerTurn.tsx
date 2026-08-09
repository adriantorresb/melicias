'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';

const THEME_PURPLE = '#9333ea';

export function PlayerTurn() {
  const players = useGameStore((state) => state.players);
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex);

  const currentPlayer = players[currentPlayerIndex];
  if (!currentPlayer) return null;

  return (
    <motion.div
      key={currentPlayer.id}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-6"
    >
      <p className="text-sm text-gray-400 mb-1">Turno de</p>
      <h2
        className="text-3xl font-bold"
        style={{ color: THEME_PURPLE }}
      >
        {currentPlayer.name}
      </h2>
    </motion.div>
  );
}
