'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useGameStore } from '@/store/gameStore';
import { cards } from '@/data/cards';
import { ArrowRight, X } from 'lucide-react';

export function GameControls() {
  const router = useRouter();
  const [showEndModal, setShowEndModal] = useState(false);
  const nextCard = useGameStore((state) => state.nextCard);
  const endGame = useGameStore((state) => state.endGame);
  const usedCardIds = useGameStore((state) => state.usedCardIds);
  const selectedCategories = useGameStore((state) => state.selectedCategories);

  const totalCards = cards.filter((card) =>
    selectedCategories.includes('limbo') || selectedCategories.includes(card.categoryId)
  ).length;

  const remainingCards = totalCards - usedCardIds.length;

  const handleNext = () => {
    nextCard();
  };

  const handleConfirmEnd = () => {
    endGame();
    setShowEndModal(false);
    router.push('/setup');
  };

  return (
    <>
      <div className="space-y-4">
        <div className="text-center text-sm text-gray-400">
          Cartas restantes: {remainingCards}
        </div>
        <Button onClick={handleNext} size="lg" className="w-full">
          <ArrowRight className="w-5 h-5 mr-2" />
          Siguiente Carta
        </Button>
        <Button onClick={() => setShowEndModal(true)} variant="ghost" size="sm" className="w-full">
          <X className="w-4 h-4 mr-2" />
          Terminar Partida
        </Button>
      </div>

      <Modal
        isOpen={showEndModal}
        onClose={() => setShowEndModal(false)}
        title="¿Terminar partida?"
        description="Se guardarán los jugadores y la categoría. Podrás iniciar una nueva ronda desde setup."
        confirmText="Terminar"
        cancelText="Cancelar"
        onConfirm={handleConfirmEnd}
        variant="danger"
      />
    </>
  );
}
