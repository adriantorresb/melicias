import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'purgatorio',
    name: 'Purgatorio',
    description: 'Preguntas suaves para calentar',
    color: '#4ade80',
  },
  {
    id: 'lujuria',
    name: 'Lujuria',
    description: 'Subiendo la temperatura',
    color: '#ef4444',
  },
  {
    id: 'limbo',
    name: 'Limbo',
    description: 'Todas las cartas mezcladas',
    color: '#a855f7',
    isMixer: true,
  },
];
