'use client';

import { motion } from 'framer-motion';

const THEME_PURPLE = '#9333ea';

export function FireBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Brillo central detrás de la carta */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${THEME_PURPLE}30 0%, ${THEME_PURPLE}10 40%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
      />

      {/* Llamas inferiores */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh]">
        {/* Capa de fondo de llamas */}
        <motion.div
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 left-[-20%] right-[-20%] h-full"
          style={{
            background: `linear-gradient(to top, ${THEME_PURPLE}20 0%, ${THEME_PURPLE}05 40%, transparent 70%)`,
            filter: 'blur(20px)',
          }}
        />

        {/* Llamas individuales */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`flame-${i}`}
            initial={{
              height: '30%',
              opacity: 0.2,
              x: '-50%',
            }}
            animate={{
              height: ['30%', '55%', '35%', '50%', '30%'],
              opacity: [0.15, 0.3, 0.2, 0.35, 0.15],
              scaleX: [1, 1.2, 0.9, 1.1, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
            className="absolute bottom-0 w-32 rounded-t-full"
            style={{
              left: `${15 + i * 17}%`,
              background: `linear-gradient(to top, ${THEME_PURPLE}40 0%, ${THEME_PURPLE}15 50%, transparent 100%)`,
              filter: 'blur(15px)',
              transformOrigin: 'bottom center',
            }}
          />
        ))}
      </div>

      {/* Partículas ascendentes */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`ember-${i}`}
          initial={{
            opacity: 0,
            y: '100vh',
            x: `${10 + Math.random() * 80}vw`,
            scale: 0,
          }}
          animate={{
            opacity: [0, 0.6, 0.3, 0],
            y: '-10vh',
            x: `${10 + Math.random() * 80}vw`,
            scale: [0, 1, 0.8, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
          }}
          className="absolute rounded-full"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            background: THEME_PURPLE,
            boxShadow: `0 0 6px 2px ${THEME_PURPLE}80`,
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Ondas de calor superpuestas */}
      <motion.div
        animate={{
          opacity: [0.05, 0.12, 0.05],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center bottom, ${THEME_PURPLE}15 0%, transparent 60%)`,
        }}
      />
    </div>
  );
}
