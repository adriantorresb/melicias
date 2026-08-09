'use client';

import Link from 'next/link';
import { Hero } from '@/components/home/Hero';
import { GameInfo } from '@/components/home/GameInfo';
import { Button } from '@/components/ui/Button';
import { useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';

export default function HomePage() {
  const players = useGameStore((state) => state.players);
  const phase = useGameStore((state) => state.phase);
  const resetGame = useGameStore((state) => state.resetGame);

  const hasSavedGame = players.length > 0;
  const isPlaying = phase === 'playing' && hasSavedGame;

  const handleNewGame = () => {
    resetGame();
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
      <Hero />
      <GameInfo />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 space-y-3"
      >
        {isPlaying ? (
          <>
            <Link href="/game">
              <Button size="lg" className="w-full">
                Continuar Partida ({players.length} jugadores)
              </Button>
            </Link>
            <Link href="/setup" onClick={handleNewGame}>
              <Button variant="ghost" size="md" className="w-full">
                Nueva Partida
              </Button>
            </Link>
          </>
        ) : hasSavedGame ? (
          <>
            <Link href="/setup">
              <Button size="lg" className="w-full">
                Nueva Ronda ({players.length} jugadores)
              </Button>
            </Link>
            <Link href="/setup" onClick={handleNewGame}>
              <Button variant="ghost" size="md" className="w-full">
                Nueva Partida
              </Button>
            </Link>
          </>
        ) : (
          <Link href="/setup">
            <Button size="lg">Empezar</Button>
          </Link>
        )}
      </motion.div>
    </main>
  );
}
