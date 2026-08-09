'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlayerForm } from '@/components/players/PlayerForm';
import { PlayerList } from '@/components/players/PlayerList';
import { CategorySelector } from '@/components/game/CategorySelector';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useGameStore } from '@/store/gameStore';
import { Play, Trash2 } from 'lucide-react';

export default function SetupPage() {
  const router = useRouter();
  const [showClearModal, setShowClearModal] = useState(false);
  const players = useGameStore((state) => state.players);
  const selectedCategories = useGameStore((state) => state.selectedCategories);
  const startGame = useGameStore((state) => state.startGame);
  const resetGame = useGameStore((state) => state.resetGame);

  const canStart = players.length >= 2 && selectedCategories.length > 0;
  const hasData = players.length > 0 || selectedCategories.length > 0;

  const handleStart = () => {
    if (!canStart) return;
    startGame();
    router.push('/game');
  };

  const handleConfirmClear = () => {
    resetGame();
    setShowClearModal(false);
  };

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-8 max-w-md mx-auto w-full">
      <h1 className="text-3xl font-bold text-white mb-8">Configurar Partida</h1>

      <div className="w-full space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-white mb-4">Jugadores</h2>
          <PlayerForm />
          <div className="mt-4">
            <PlayerList />
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-4">Categorías</h2>
          <CategorySelector />
        </section>

        <Button
          onClick={handleStart}
          disabled={!canStart}
          size="lg"
          className="w-full"
        >
          <Play className="w-5 h-5 mr-2" />
          Iniciar Juego
        </Button>

        {!canStart && (
          <p className="text-center text-sm text-gray-500">
            {players.length < 2
              ? 'Añade al menos 2 jugadores'
              : 'Selecciona una dificultad'}
          </p>
        )}

        {hasData && (
          <Button
            onClick={() => setShowClearModal(true)}
            variant="ghost"
            size="sm"
            className="w-full text-red-400 hover:text-red-300 hover:bg-red-950/30"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Limpiar todo y empezar de cero
          </Button>
        )}
      </div>

      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="¿Empezar de cero?"
        description="Se borrarán todos los jugadores y la dificultad seleccionada."
        confirmText="Limpiar todo"
        cancelText="Cancelar"
        onConfirm={handleConfirmClear}
        variant="danger"
      />
    </main>
  );
}
