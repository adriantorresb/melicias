'use client';

import Link from 'next/link';
import { Hero } from '@/components/home/Hero';
import { GameInfo } from '@/components/home/GameInfo';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
      <Hero />
      <GameInfo />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8"
      >
        <Link href="/setup">
          <Button size="lg">Empezar</Button>
        </Link>
      </motion.div>
    </main>
  );
}
