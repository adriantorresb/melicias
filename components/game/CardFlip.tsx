'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardFlipProps {
  isFlipped: boolean;
  frontContent: ReactNode;
  backContent: ReactNode;
}

export function CardFlip({ isFlipped, frontContent, backContent }: CardFlipProps) {
  return (
    <div className="relative w-full h-full" style={{ perspective: '1200px' }}>
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ 
          duration: 0.7, 
          ease: [0.4, 0, 0.2, 1]
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-0 rounded-2xl"
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          {frontContent}
        </div>
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {backContent}
        </div>
      </motion.div>
    </div>
  );
}
