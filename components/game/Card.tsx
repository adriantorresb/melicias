'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { categories } from '@/data/categories';
import { CardFlip } from './CardFlip';
import { SmokeEffect } from './SmokeEffect';

const THEME_PURPLE = '#9333ea';
const ROTATION_INCREMENT = 1080; // 3 vueltas completas

export function Card() {
  const currentCard = useGameStore((state) => state.currentCard);
  const currentCardText = useGameStore((state) => state.currentCardText);
  const [rotation, setRotation] = useState(0);
  const [showSmoke, setShowSmoke] = useState(false);
  const [displayCard, setDisplayCard] = useState(currentCard);
  const [displayText, setDisplayText] = useState(currentCardText);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!currentCard) return;
    if (currentCard.id === displayCard?.id) return;

    setShowSmoke(true);
    setIsAnimating(true);

    const changeContentTimer = setTimeout(() => {
      setDisplayCard(currentCard);
      setDisplayText(currentCardText);
      setRotation((prev) => prev + ROTATION_INCREMENT);
    }, 200);

    const hideSmokeTimer = setTimeout(() => {
      setShowSmoke(false);
      setIsAnimating(false);
    }, 1900);

    return () => {
      clearTimeout(changeContentTimer);
      clearTimeout(hideSmokeTimer);
    };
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
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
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
        <SmokeEffect isVisible={showSmoke} intensity={isAnimating ? 22 : 0} color={THEME_PURPLE} />
        <CardFlip
          rotation={rotation}
          frontContent={backContent}
          backContent={backContent}
        />
      </div>
    </div>
  );
}
