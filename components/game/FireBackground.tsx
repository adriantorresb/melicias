'use client';

import { motion } from 'framer-motion';

const THEME_PURPLE = '#9333ea';
const LIGHT_PURPLE = '#c084fc';

interface FlameProps {
  height: string;
  width: string;
  left: string;
  delay: number;
  duration: number;
  opacity: number;
  blur?: number;
  color?: string;
  zIndex?: number;
}

function Flame({
  height,
  width,
  left,
  delay,
  duration,
  opacity,
  blur = 12,
  color = THEME_PURPLE,
  zIndex = 1,
}: FlameProps) {
  return (
    <motion.div
      initial={{
        height,
        opacity: opacity * 0.7,
        skewX: 0,
        rotate: 0,
        scaleX: 1,
      }}
      animate={{
        height: [height, `calc(${height} * 1.25)`, `calc(${height} * 0.9)`, `calc(${height} * 1.15)`, height],
        opacity: [opacity * 0.7, opacity, opacity * 0.8, opacity * 1.1, opacity * 0.7],
        skewX: [-3, 2, -2, 3, -3],
        rotate: [-1, 1, -0.5, 1.5, -1],
        scaleX: [1, 1.1, 0.95, 1.05, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className="absolute bottom-0 -translate-x-1/2"
      style={{
        left,
        width,
        zIndex,
        background: `linear-gradient(to top, ${color}70 0%, ${color}45 25%, ${LIGHT_PURPLE}25 50%, ${color}10 80%, transparent 100%)`,
        borderRadius: '45% 55% 50% 50% / 80% 80% 20% 20%',
        filter: `blur(${blur}px)`,
        transformOrigin: 'bottom center',
      }}
    />
  );
}

export function FireBackground() {
  const flames: FlameProps[] = [
    // Llamas traseras grandes y difusas
    { height: '45vh', width: '18vw', left: '5%', delay: 0, duration: 4, opacity: 0.35, blur: 25, zIndex: 1 },
    { height: '50vh', width: '22vw', left: '25%', delay: 0.5, duration: 4.5, opacity: 0.3, blur: 28, zIndex: 1 },
    { height: '48vh', width: '20vw', left: '50%', delay: 1, duration: 4.2, opacity: 0.35, blur: 26, zIndex: 1 },
    { height: '52vh', width: '24vw', left: '75%', delay: 1.5, duration: 4.8, opacity: 0.3, blur: 30, zIndex: 1 },
    { height: '46vh', width: '19vw', left: '95%', delay: 0.8, duration: 4.3, opacity: 0.32, blur: 27, zIndex: 1 },

    // Llamas medias
    { height: '35vh', width: '12vw', left: '12%', delay: 0.3, duration: 3.5, opacity: 0.45, blur: 18, zIndex: 2 },
    { height: '38vh', width: '14vw', left: '32%', delay: 0.8, duration: 3.8, opacity: 0.4, blur: 16, zIndex: 2 },
    { height: '36vh', width: '13vw', left: '58%', delay: 1.2, duration: 3.6, opacity: 0.42, blur: 17, zIndex: 2 },
    { height: '40vh', width: '15vw', left: '85%', delay: 0.6, duration: 3.9, opacity: 0.38, blur: 19, zIndex: 2 },

    // Llamas delanteras más definidas
    { height: '22vh', width: '8vw', left: '20%', delay: 0.2, duration: 2.8, opacity: 0.55, blur: 10, zIndex: 3 },
    { height: '26vh', width: '9vw', left: '42%', delay: 0.7, duration: 3.2, opacity: 0.5, blur: 11, zIndex: 3 },
    { height: '24vh', width: '8vw', left: '68%', delay: 1.1, duration: 2.9, opacity: 0.52, blur: 10, zIndex: 3 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Brillo central detrás de la carta */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${THEME_PURPLE}45 0%, ${THEME_PURPLE}20 35%, transparent 70%)`,
          filter: 'blur(50px)',
        }}
      />

      {/* Base de fuego ancha */}
      <div className="absolute bottom-0 left-[-10%] right-[-10%] h-[15vh]">
        <motion.div
          animate={{
            opacity: [0.5, 0.75, 0.5],
            scaleX: [1, 1.05, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${THEME_PURPLE}60 0%, ${THEME_PURPLE}25 40%, transparent 100%)`,
            filter: 'blur(30px)',
            borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
          }}
        />
      </div>

      {/* Llamas con forma orgánica */}
      <div className="absolute bottom-0 left-0 right-0 h-[75vh]">
        {flames.map((flame, index) => (
          <Flame key={index} {...flame} />
        ))}
      </div>

      {/* Partículas ascendentes */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={`ember-${i}`}
          initial={{
            opacity: 0,
            y: '100vh',
            x: `${5 + Math.random() * 90}vw`,
            scale: 0,
          }}
          animate={{
            opacity: [0, 0.8, 0.4, 0],
            y: '-10vh',
            x: `${5 + Math.random() * 90}vw`,
            scale: [0, 1.2, 0.9, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 5,
          }}
          className="absolute rounded-full"
          style={{
            width: 2 + Math.random() * 5,
            height: 2 + Math.random() * 5,
            background: THEME_PURPLE,
            boxShadow: `0 0 8px 3px ${THEME_PURPLE}90`,
            filter: 'blur(1px)',
          }}
        />
      ))}

      {/* Ondas de calor superpuestas */}
      <motion.div
        animate={{
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center bottom, ${THEME_PURPLE}25 0%, transparent 60%)`,
        }}
      />
    </div>
  );
}
