'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardFlipProps {
  rotation: number;
  frontContent: ReactNode;
  backContent: ReactNode;
}

export function CardFlip({ rotation, frontContent, backContent }: CardFlipProps) {
  return (
    <div className="relative w-full h-full" style={{ perspective: '1200px' }}>
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: rotation }}
        transition={{
          duration: 1.8,
          ease: [0.15, 0.85, 0.35, 1], // ease-out suave: empieza rápido y frena al final
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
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
