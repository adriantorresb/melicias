'use client';

import { categories } from '@/data/categories';
import { useGameStore } from '@/store/gameStore';
import { cn } from '@/lib/utils';

export function CategorySelector() {
  const selectedCategories = useGameStore((state) => state.selectedCategories);
  const setSelectedCategories = useGameStore((state) => state.setSelectedCategories);

  const toggleCategory = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        Selecciona categorías
      </label>
      <div className="grid gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => toggleCategory(category.id)}
            className={cn(
              'p-4 rounded-lg border-2 transition-all text-left',
              selectedCategories.includes(category.id)
                ? 'border-current bg-opacity-20'
                : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
            )}
            style={{
              borderColor: selectedCategories.includes(category.id)
                ? category.color
                : undefined,
              backgroundColor: selectedCategories.includes(category.id)
                ? `${category.color}20`
                : undefined,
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
                  'w-6 h-6 rounded border-2 flex items-center justify-center transition-all',
                  selectedCategories.includes(category.id)
                    ? 'border-current bg-current'
                    : 'border-gray-600'
                )}
                style={{
                  borderColor: selectedCategories.includes(category.id)
                    ? category.color
                    : undefined,
                  backgroundColor: selectedCategories.includes(category.id)
                    ? category.color
                    : undefined,
                }}
              >
                {selectedCategories.includes(category.id) && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
