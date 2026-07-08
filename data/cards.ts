import { Card } from '@/types';

export const cards: Card[] = [
  // PURGATORIO - Nivel light
  {
    id: 'purg-001',
    categoryId: 'purgatorio',
    text: '¿Cuál es tu mayor miedo irracional?',
  },
  {
    id: 'purg-002',
    categoryId: 'purgatorio',
    text: '{{nombre}}, confiesa algo vergonzoso que te haya pasado recientemente',
  },
  {
    id: 'purg-003',
    categoryId: 'purgatorio',
    text: '¿Cuál es la mentira más grande que has contado?',
  },
  {
    id: 'purg-004',
    categoryId: 'purgatorio',
    text: '{{nombre}}, imita a otro jugador del grupo',
  },
  {
    id: 'purg-005',
    categoryId: 'purgatorio',
    text: '¿Qué es lo más raro que has comido?',
  },

  // LUJURIA - Nivel picante
  {
    id: 'luj-001',
    categoryId: 'lujuria',
    text: '{{nombre}}, describe tu cita ideal',
  },
  {
    id: 'luj-002',
    categoryId: 'lujuria',
    text: '¿Cuál es tu mayor fantasía?',
  },
  {
    id: 'luj-003',
    categoryId: 'lujuria',
    text: '{{nombre}}, demuestra tu mejor cara de seducción',
    genderSpecific: 'male',
  },
  {
    id: 'luj-004',
    categoryId: 'lujuria',
    text: '¿Qué parte del cuerpo te parece más atractiva?',
  },
  {
    id: 'luj-005',
    categoryId: 'lujuria',
    text: '{{nombre}}, susurra algo provocador al oído del jugador de tu derecha',
  },
];
