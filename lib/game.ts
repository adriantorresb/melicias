import { Card, Gender, Player } from '@/types';

export function shuffleCards(cards: Card[]): Card[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getNextCard(
  allCards: Card[],
  usedIds: Set<string>,
  selectedCategories: string[],
  playerGender: Gender,
  isMixer: boolean
): Card | null {
  let availableCards = allCards.filter((card) => !usedIds.has(card.id));

  if (!isMixer) {
    availableCards = availableCards.filter((card) =>
      selectedCategories.includes(card.categoryId)
    );
  }

  availableCards = availableCards.filter(
    (card) => !card.genderSpecific || card.genderSpecific === playerGender
  );

  if (availableCards.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * availableCards.length);
  return availableCards[randomIndex];
}

export function replaceTemplateVariables(text: string, player: Player): string {
  return text.replace(/\{\{nombre\}\}/g, player.name);
}

export function checkGameFinished(totalCards: number, usedCards: number): boolean {
  return usedCards >= totalCards;
}
