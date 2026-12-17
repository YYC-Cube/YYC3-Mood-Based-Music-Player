import React from 'react';
import { motion } from 'motion/react';

export interface Mood {
  id: string;
  name: string;
  color: string;
  gradient: string;
  glowColor: string;
  icon: string;
  description: string;
}

interface MoodRingProps {
  mood: Mood;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

export function MoodRing({ mood, isSelected, onClick, index }: MoodRingProps) {
  const pulseVariants = {
    pulse: {
      scale: [1, 1.05, 1],
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 2,
        repeat: Infinity,
        delay: index * 0.2
      }
    }
  };

  const waveVariants = {
    wave: {
      pathLength: [0, 1, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        delay: index * 0.3
      }
    }
  };

  return (
    <motion.div
      className="relative cursor-pointer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {/* Main ring */}
      <motion.div
        className={`
          w-32 h-32 rounded-full relative overflow-hidden
          ${isSelected ? 'ring-4 ring-white/50' : ''}
        `}
        style={{
          background: mood.gradient,
          boxShadow: isSelected 
            ? `0 0 30px ${mood.glowColor}60, 0 0 60px ${mood.glowColor}30` 
            : `0 0 20px ${mood.glowColor}40`
        }}
        variants={pulseVariants}
        animate="pulse"
      >
        {/* Inner glow */}
        <div 
          className="absolute inset-2 rounded-full opacity-50"
          style={{
            background: `radial-gradient(circle, ${mood.glowColor}40 0%, transparent 70%)`
          }}
        />
        
        {/* Morphing wave animation */}
        <svg 
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 128 128"
        >
          <motion.path
            d="M20,64 Q64,20 108,64 T20,64"
            fill="none"
            stroke={mood.glowColor}
            strokeWidth="2"
            strokeOpacity="0.6"
            variants={waveVariants}
            animate="wave"
          />
          <motion.path
            d="M30,64 Q64,100 98,64 T30,64"
            fill="none"
            stroke={mood.glowColor}
            strokeWidth="1.5"
            strokeOpacity="0.4"
            variants={waveVariants}
            animate="wave"
            style={{ animationDelay: '0.5s' }}
          />
        </svg>

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">{mood.icon}</span>
        </div>

        {/* Floating particles */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: mood.glowColor }}
            animate={{
              x: [10, 110, 10],
              y: [20 + i * 30, 100 - i * 20, 20 + i * 30],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8
            }}
          />
        ))}
      </motion.div>

      {/* Label */}
      <motion.div 
        className="mt-3 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <p className="text-white/90 font-medium">{mood.name}</p>
        <p className="text-white/60 text-sm mt-1">{mood.description}</p>
      </motion.div>
    </motion.div>
  );
}