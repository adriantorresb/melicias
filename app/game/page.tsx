'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlayerTurn } from '@/components/game/PlayerTurn';
import { Card } from '@/components/game/Card';
import { GameControls } from '@/components/game/GameControls';
import { FireBackground } from '@/components/game/FireBackground';
import { Modal } from '@/components/ui/Modal';
import { useGameStore } from '@/store/gameStore';

export default function GamePage() {
  const router = useRouter();
  const [showFinishedModal, setShowFinishedModal] = useState(false);
  const phase = useGameStore((state) => state.phase);
  const currentCard = useGameStore((state) => state.currentCard);
  const endGame = useGameStore((state) => state.endGame);

  useEffect(() => {
    if (phase !== 'playing' && phase !== 'finished') {
      router.push('/setup');
    }
  }, [phase, router]);

  useEffect(() => {
    if (phase === 'finished') {
      setShowFinishedModal(true);
    }
  }, [phase]);

  const handleFinishGame = () => {
    endGame();
    setShowFinishedModal(false);
    router.push('/setup');
  };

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

      <Modal
        isOpen={showFinishedModal}
        onClose={handleFinishGame}
        title="¡Partida terminada!"
        description="Se han acabado las cartas. Los jugadores se han guardado para una nueva ronda."
        confirmText="Volver a setup"
        cancelText="Volver a setup"
        onConfirm={handleFinishGame}
      />
    </>
  );
}
