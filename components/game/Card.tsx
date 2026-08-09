'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { categories } from '@/data/categories';
import { CardFlip } from './CardFlip';
import { SmokeEffect } from './SmokeEffect';

const THEME_PURPLE = '#9333ea';

export function Card() {
  const currentCard = useGameStore((state) => state.currentCard);
  const currentCardText = useGameStore((state) => state.currentCardText);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [displayCard, setDisplayCard] = useState(currentCard);
  const [displayText, setDisplayText] = useState(currentCardText);

  // Efecto para animar la primera carta al inicio
  useEffect(() => {
    if (currentCard && !isFlipped && currentCard.id === displayCard?.id) {
      setShowSmoke(true);
      setTimeout(() => {
        setIsFlipped(true);
      }, 200);
      setTimeout(() => {
        setShowSmoke(false);
      }, 900);
    }
  }, []);

  useEffect(() => {
    if (currentCard && currentCard.id !== displayCard?.id) {
      setShowSmoke(true);
      setIsFlipped(false);

      setTimeout(() => {
        setDisplayCard(currentCard);
        setDisplayText(currentCardText);
        setIsFlipped(true);
      }, 300);

      setTimeout(() => {
        setShowSmoke(false);
      }, 1000);
    }
  }, [currentCard, currentCardText, displayCard?.id]);

  const category = displayCard
    ? categories.find((c) => c.id === displayCard.categoryId)
    : null;

  const categoryColor = category?.color || THEME_PURPLE;

  const frontContent = (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 rounded-2xl flex items-center justify-center shadow-2xl">
      <div className="text-center">
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-6xl mb-4"
        >
          🎴
        </motion.div>
        <p className="text-gray-400 text-sm">Toca para revelar</p>
      </div>
    </div>
  );

  const backContent = (
    <div
      className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 rounded-2xl p-6 flex flex-col shadow-2xl"
      style={{ borderColor: THEME_PURPLE }}
    >
      {category && (
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 self-start"
          style={{
            backgroundColor: `${categoryColor}20`,
            color: categoryColor,
          }}
        >
          {category.name}
        </div>
      )}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-white text-lg md:text-xl text-center leading-relaxed">
          {displayText}
        </p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="relative aspect-[3/4]">
        <SmokeEffect isVisible={showSmoke} intensity={18} color={THEME_PURPLE} />
        <CardFlip
          isFlipped={isFlipped}
          frontContent={frontContent}
          backContent={backContent}
        />
      </div>
    </div>
  );
}
