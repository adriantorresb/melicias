'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';

interface SmokeEffectProps {
  isVisible: boolean;
  intensity?: number;
  color?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

export function SmokeEffect({ isVisible, intensity = 16, color = '#a855f7' }: SmokeEffectProps) {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: intensity }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 160,
      y: (Math.random() - 0.5) * 80,
      size: 30 + Math.random() * 100,
      duration: 0.8 + Math.random() * 0.8,
      delay: Math.random() * 0.25,
      drift: (Math.random() - 0.5) * 120,
      opacity: 0.3 + Math.random() * 0.4,
    }));
  }, [intensity, isVisible]);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-visible z-20"
      style={{ perspective: '1000px' }}
    >
      <AnimatePresence>
        {isVisible && (
          <>
            {/* Nube central densa */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 0.7, scale: 1.2 }}
              exit={{ opacity: 0, scale: 1.6 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: 240,
                height: 240,
                background: `radial-gradient(circle, ${color}40 0%, ${color}10 40%, transparent 70%)`,
                filter: 'blur(20px)',
                mixBlendMode: 'screen',
              }}
            />

            {/* Partículas de humo */}
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{
                  opacity: 0,
                  scale: 0.2,
                  x: `calc(-50% + ${particle.x}px)`,
                  y: `calc(-50% + ${particle.y}px)`,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, particle.opacity, 0],
                  scale: [0.2, 1.2, 1.8],
                  x: `calc(-50% + ${particle.x + particle.drift}px)`,
                  y: `calc(-50% - ${80 + Math.random() * 60}px)`,
                  rotate: Math.random() > 0.5 ? 90 : -90,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  ease: 'easeOut',
                }}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: particle.size,
                  height: particle.size,
                  background: `radial-gradient(circle, ${color}60 0%, ${color}20 40%, transparent 70%)`,
                  filter: `blur(${8 + Math.random() * 8}px)`,
                  mixBlendMode: 'screen',
                }}
              />
            ))}

            {/* Destellos mágicos */}
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: '-50%',
                  y: '-50%',
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: `calc(-50% + ${(Math.random() - 0.5) * 140}px)`,
                  y: `calc(-50% + ${(Math.random() - 0.5) * 140}px)`,
                }}
                transition={{
                  duration: 0.4 + Math.random() * 0.3,
                  delay: Math.random() * 0.2,
                  ease: 'easeOut',
                }}
                className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-white"
                style={{
                  boxShadow: `0 0 10px 2px ${color}`,
                  filter: 'blur(1px)',
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
