'use client';

import { motion } from 'framer-motion';

interface SmokeEffectProps {
  isVisible: boolean;
  intensity?: number;
}

export function SmokeEffect({ isVisible, intensity = 10 }: SmokeEffectProps) {
  if (!isVisible) return null;

  const particles = Array.from({ length: intensity }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((i) => {
        const randomX = (Math.random() - 0.5) * 200;
        const randomDelay = Math.random() * 0.3;
        const randomDuration = 0.8 + Math.random() * 0.4;
        const randomSize = 40 + Math.random() * 60;

        return (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              scale: 0.5,
              x: '50%',
              y: '50%',
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0.5, 1.5, 2],
              x: `calc(50% + ${randomX}px)`,
              y: '-50%',
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: randomDuration,
              delay: randomDelay,
              ease: 'easeOut',
            }}
            className="absolute rounded-full"
            style={{
              width: randomSize,
              height: randomSize,
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(168, 85, 247, 0) 70%)',
              filter: 'blur(8px)',
              mixBlendMode: 'screen',
            }}
          />
        );
      })}
    </div>
  );
}
