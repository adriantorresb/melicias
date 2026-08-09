import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Player, Card, GamePhase } from '@/types';
import { getNextCard, replaceTemplateVariables } from '@/lib/game';
import { cards as allCards } from '@/data/cards';
import { categories } from '@/data/categories';

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  currentCard: Card | null;
  currentCardText: string;
  selectedCategories: string[];
  usedCardIds: string[];
  phase: GamePhase;

  addPlayer: (player: Player) => void;
  removePlayer: (id: string) => void;
  setSelectedCategories: (categories: string[]) => void;
  startGame: () => void;
  nextCard: () => void;
  nextTurn: () => void;
  endGame: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      players: [],
      currentPlayerIndex: 0,
      currentCard: null,
      currentCardText: '',
      selectedCategories: [],
      usedCardIds: [],
      phase: 'idle',

      addPlayer: (player) =>
        set((state) => ({
          players: [...state.players, player],
        })),

      removePlayer: (id) =>
        set((state) => ({
          players: state.players.filter((p) => p.id !== id),
        })),

      setSelectedCategories: (cats) =>
        set({ selectedCategories: cats }),

      startGame: () => {
        const { players, selectedCategories } = get();
        if (players.length < 2 || selectedCategories.length === 0) return;

        const currentPlayer = players[0];
        const isMixer = selectedCategories.includes('limbo');

        const card = getNextCard(
          allCards,
          new Set(),
          selectedCategories,
          currentPlayer.gender,
          isMixer
        );

        set({
          phase: 'playing',
          currentPlayerIndex: 0,
          currentCard: card,
          currentCardText: card ? replaceTemplateVariables(card.text, currentPlayer) : '',
          usedCardIds: card ? [card.id] : [],
        });
      },

      nextCard: () => {
        const { players, currentPlayerIndex, selectedCategories, usedCardIds } = get();
        const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
        const nextPlayer = players[nextPlayerIndex];
        const isMixer = selectedCategories.includes('limbo');

        const usedSet = new Set(usedCardIds);
        const card = getNextCard(
          allCards,
          usedSet,
          selectedCategories,
          nextPlayer.gender,
          isMixer
        );

        if (!card) {
          set({ phase: 'finished' });
          return;
        }

        set({
          currentCard: card,
          currentCardText: replaceTemplateVariables(card.text, nextPlayer),
          currentPlayerIndex: nextPlayerIndex,
          usedCardIds: [...usedCardIds, card.id],
        });
      },

      nextTurn: () => {
        const { players, currentPlayerIndex } = get();
        set({
          currentPlayerIndex: (currentPlayerIndex + 1) % players.length,
        });
      },

      endGame: () =>
        set((state) => ({
          currentPlayerIndex: 0,
          currentCard: null,
          currentCardText: '',
          usedCardIds: [],
          phase: 'idle',
          players: state.players,
          selectedCategories: state.selectedCategories,
        })),

      resetGame: () =>
        set({
          players: [],
          currentPlayerIndex: 0,
          currentCard: null,
          currentCardText: '',
          selectedCategories: [],
          usedCardIds: [],
          phase: 'idle',
        }),
    }),
    {
      name: 'melicias-game',
    }
  )
);
