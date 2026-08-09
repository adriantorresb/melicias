'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { useGameStore } from '@/store/gameStore';
import { Gender } from '@/types';
import { UserPlus } from 'lucide-react';

const genderOptions = [
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Femenino' },
  { value: 'other', label: 'Otro' },
];

export function PlayerForm() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [error, setError] = useState('');
  const addPlayer = useGameStore((state) => state.addPlayer);
  const players = useGameStore((state) => state.players);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('El nombre es obligatorio');
      return;
    }

    if (players.some((p) => p.name.toLowerCase() === name.trim().toLowerCase())) {
      setError('Ya existe un jugador con ese nombre');
      return;
    }

    addPlayer({
      id: Date.now().toString(),
      name: name.trim(),
      gender,
    });

    setName('');
    setGender('male');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre del jugador"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ej: Adrián"
        error={error}
      />
      <Select
        label="Género"
        value={gender}
        onChange={(e) => setGender(e.target.value as Gender)}
        options={genderOptions}
      />
      <Button type="submit" className="w-full">
        <UserPlus className="w-5 h-5 mr-2" />
        Añadir Jugador
      </Button>
    </form>
  );
}
