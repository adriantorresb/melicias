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
    <div className="relative w-full max-w-sm mx-auto" style={{ perspective: '1000px' }}>
      <motion.div
        className="relative w-full aspect-[3/4]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-0 rounded-2xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {frontContent}
        </div>
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {backContent}
        </div>
      </motion.div>
    </div>
  );
}
