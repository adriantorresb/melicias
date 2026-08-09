'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { cn } from '@/lib/utils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  variant?: 'default' | 'danger';
  children?: React.ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  onConfirm,
  variant = 'default',
  children,
}: ModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              'relative w-full max-w-sm rounded-2xl border-2 p-6 shadow-2xl',
              variant === 'danger'
                ? 'bg-gray-900 border-red-500/50'
                : 'bg-gray-900 border-purple-500/50'
            )}
          >
            <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
            {description && (
              <p className="text-gray-400 mb-6">{description}</p>
            )}
            {children}
            <div className="flex gap-3 mt-6">
              <Button
                onClick={onClose}
                variant="ghost"
                className="flex-1"
              >
                {cancelText}
              </Button>
              {onConfirm && (
                <Button
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  variant={variant === 'danger' ? 'secondary' : 'primary'}
                  className={cn(
                    'flex-1',
                    variant === 'danger' && 'bg-red-600 hover:bg-red-700 text-white'
                  )}
                >
                  {confirmText}
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
