import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mood } from './MoodRing';

interface MoodTransitionProps {
  mood: Mood | null;
  isActive: boolean;
  onComplete: () => void;
}

export function MoodTransition({ mood, isActive, onComplete }: MoodTransitionProps) {
  if (!mood || !isActive) return null;

  const getTransitionVariants = () => {
    switch (mood.id) {
      case 'happy':
        return {
          initial: { scale: 0, rotate: -180, opacity: 0 },
          animate: { 
            scale: [0, 1.2, 0.8, 1], 
            rotate: [0, 360],
            opacity: [0, 1, 1, 0],
            background: [
              'radial-gradient(circle, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
              'radial-gradient(circle, #f472b6 0%, #ec4899 50%, #be185d 100%)',
              'radial-gradient(circle, #fbbf24 0%, #f59e0b 50%, #d97706 100%)'
            ]
          },
          exit: { scale: 0, opacity: 0 }
        };
      case 'chill':
        return {
          initial: { scale: 0, opacity: 0 },
          animate: { 
            scale: [0, 1],
            opacity: [0, 0.3, 0.7, 0],
            background: [
              'radial-gradient(circle, #3b82f6 0%, #1e40af 100%)',
              'radial-gradient(circle, #8b5cf6 0%, #7c3aed 100%)',
              'radial-gradient(circle, #06b6d4 0%, #0891b2 100%)'
            ]
          },
          exit: { scale: 1.2, opacity: 0 }
        };
      case 'energetic':
        return {
          initial: { scale: 0.1, opacity: 0 },
          animate: { 
            scale: [0.1, 3, 1, 2, 0],
            opacity: [0, 1, 0.8, 1, 0],
            background: [
              'radial-gradient(circle, #ef4444 0%, #dc2626 100%)',
              'radial-gradient(circle, #f97316 0%, #ea580c 100%)',
              'radial-gradient(circle, #eab308 0%, #ca8a04 100%)'
            ]
          },
          exit: { scale: 0, opacity: 0 }
        };
      case 'sad':
        return {
          initial: { scale: 1, opacity: 0 },
          animate: { 
            scale: [1, 1.5, 2, 0],
            opacity: [0, 0.6, 0.8, 0],
            background: [
              'radial-gradient(circle, #1e40af 0%, #1e3a8a 100%)',
              'radial-gradient(circle, #0f172a 0%, #020617 100%)'
            ]
          },
          exit: { scale: 0, opacity: 0 }
        };
      case 'romantic':
        return {
          initial: { scale: 0, opacity: 0 },
          animate: { 
            scale: [0, 1.2, 0.8, 1, 0],
            opacity: [0, 0.8, 1, 0.9, 0],
            background: [
              'radial-gradient(circle, #f472b6 0%, #ec4899 100%)',
              'radial-gradient(circle, #fbbf24 0%, #f59e0b 100%)',
              'radial-gradient(circle, #f87171 0%, #ef4444 100%)'
            ]
          },
          exit: { scale: 0, opacity: 0 }
        };
      case 'focus':
        return {
          initial: { scale: 0, rotate: 0, opacity: 0 },
          animate: { 
            scale: [0, 0.5, 1, 0.8, 0],
            rotate: [0, 90, 180, 270, 360],
            opacity: [0, 0.7, 1, 0.8, 0],
            background: [
              'radial-gradient(circle, #10b981 0%, #059669 100%)',
              'radial-gradient(circle, #06b6d4 0%, #0891b2 100%)',
              'radial-gradient(circle, #8b5cf6 0%, #7c3aed 100%)'
            ]
          },
          exit: { scale: 0, opacity: 0 }
        };
      default:
        return {
          initial: { scale: 0, opacity: 0 },
          animate: { scale: [0, 1, 0], opacity: [0, 1, 0] },
          exit: { scale: 0, opacity: 0 }
        };
    }
  };

  const variants = getTransitionVariants();

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={variants}
        transition={{ duration: 2, ease: "easeInOut" }}
        onAnimationComplete={onComplete}
      >
        {/* Heart shapes for romantic */}
        {mood.id === 'romantic' && (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-6xl opacity-60"
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{ 
                  x: Math.cos(i * Math.PI / 4) * 200,
                  y: Math.sin(i * Math.PI / 4) * 200,
                  scale: [0, 1, 0],
                  rotate: 360
                }}
                transition={{ duration: 2, delay: i * 0.1 }}
              >
                💕
              </motion.div>
            ))}
          </>
        )}

        {/* Geometric shapes for focus */}
        {mood.id === 'focus' && (
          <>
            {Array.from({ length: 4 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-20 h-20 border-2 border-teal-400/60"
                style={{ 
                  clipPath: i % 2 === 0 ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                }}
                initial={{ scale: 0, rotate: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  rotate: [0, 180, 360],
                  x: [0, (i - 1.5) * 100],
                  y: [0, ((i % 2) - 0.5) * 100]
                }}
                transition={{ duration: 2, delay: i * 0.2 }}
              />
            ))}
          </>
        )}

        {/* Central pulse effect */}
        <motion.div
          className="w-96 h-96 rounded-full blur-xl"
          style={{ background: mood.gradient }}
          animate={{
            scale: [0, 2, 0],
            opacity: [0, 0.7, 0]
          }}
          transition={{ duration: 2 }}
        />
      </motion.div>
    </AnimatePresence>
  );
}