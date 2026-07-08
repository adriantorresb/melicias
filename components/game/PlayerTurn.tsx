'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { categories } from '@/data/categories';

export function PlayerTurn() {
  const players = useGameStore((state) => state.players);
  const currentPlayerIndex = useGameStore((state) => state.currentPlayerIndex);
  const currentCard = useGameStore((state) => state.currentCard);

  const currentPlayer = players[currentPlayerIndex];
  if (!currentPlayer) return null;

  const category = currentCard
    ? categories.find((c) => c.id === currentCard.categoryId)
    : null;

  const categoryColor = category?.color || '#a855f7';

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
        style={{ color: categoryColor }}
      >
        {currentPlayer.name}
      </h2>
    </motion.div>
  );
}
