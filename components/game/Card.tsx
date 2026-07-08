'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { categories } from '@/data/categories';
import { CardFlip } from './CardFlip';
import { SmokeEffect } from './SmokeEffect';

export function Card() {
  const currentCard = useGameStore((state) => state.currentCard);
  const currentCardText = useGameStore((state) => state.currentCardText);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [displayCard, setDisplayCard] = useState(currentCard);
  const [displayText, setDisplayText] = useState(currentCardText);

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
      }, 900);
    }
  }, [currentCard, currentCardText, displayCard?.id]);

  const category = displayCard
    ? categories.find((c) => c.id === displayCard.categoryId)
    : null;

  const categoryColor = category?.color || '#a855f7';

  const frontContent = (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 rounded-2xl flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🎴</div>
        <p className="text-gray-400 text-sm">Toca para revelar</p>
      </div>
    </div>
  );

  const backContent = (
    <div
      className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 rounded-2xl p-6 flex flex-col"
      style={{ borderColor: categoryColor }}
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
    <div className="relative">
      <SmokeEffect isVisible={showSmoke} intensity={12} />
      <CardFlip
        isFlipped={isFlipped}
        frontContent={frontContent}
        backContent={backContent}
      />
    </div>
  );
}
