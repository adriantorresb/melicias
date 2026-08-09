'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PlayerTurn } from '@/components/game/PlayerTurn';
import { Card } from '@/components/game/Card';
import { GameControls } from '@/components/game/GameControls';
import { FireBackground } from '@/components/game/FireBackground';
import { useGameStore } from '@/store/gameStore';

export default function GamePage() {
  const router = useRouter();
  const phase = useGameStore((state) => state.phase);
  const currentCard = useGameStore((state) => state.currentCard);

  useEffect(() => {
    if (phase !== 'playing') {
      router.push('/setup');
    }
  }, [phase, router]);

  useEffect(() => {
    if (phase === 'finished') {
      alert('¡Se han acabado las cartas! Partida terminada.');
      router.push('/');
    }
  }, [phase, router]);

  if (phase !== 'playing' || !currentCard) {
    return null;
  }

  return (
    <>
      <FireBackground />
      <main className="relative flex-1 flex flex-col items-center px-4 py-8 max-w-md mx-auto w-full z-10">
        <PlayerTurn />
        <div className="flex-1 flex items-center justify-center w-full my-8">
          <Card />
        </div>
        <GameControls />
      </main>
    </>
  );
}
