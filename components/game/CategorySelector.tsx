'use client';

import { categories } from '@/data/categories';
import { useGameStore } from '@/store/gameStore';
import { cn } from '@/lib/utils';

export function CategorySelector() {
  const selectedCategories = useGameStore((state) => state.selectedCategories);
  const setSelectedCategories = useGameStore((state) => state.setSelectedCategories);

  const selectedCategoryId = selectedCategories[0] || null;

  const selectCategory = (categoryId: string) => {
    if (selectedCategoryId === categoryId) {
      // Permitir deseleccionar si ya está seleccionada
      setSelectedCategories([]);
    } else {
      setSelectedCategories([categoryId]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        Selecciona una dificultad
      </label>
      <div className="grid gap-3">
        {categories.map((category) => {
          const isSelected = selectedCategoryId === category.id;

          return (
            <button
              key={category.id}
              onClick={() => selectCategory(category.id)}
              className={cn(
                'p-4 rounded-lg border-2 transition-all text-left',
                isSelected
                  ? 'border-current bg-opacity-20'
                  : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
              )}
              style={{
                borderColor: isSelected ? category.color : undefined,
                backgroundColor: isSelected ? `${category.color}20` : undefined,
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-white">{category.name}</h3>
                  {category.description && (
                    <p className="text-sm text-gray-400 mt-1">
                      {category.description}
                    </p>
                  )}
                </div>
                <div
                  className={cn(
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                    isSelected ? 'border-current' : 'border-gray-600'
                  )}
                  style={{
                    borderColor: isSelected ? category.color : undefined,
                  }}
                >
                  {isSelected && (
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
