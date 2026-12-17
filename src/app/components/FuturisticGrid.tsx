import React from 'react';
import { motion } from 'motion/react';

interface FuturisticGridProps {
  className?: string;
  opacity?: number;
}

export function FuturisticGrid({ className = '', opacity = 0.1 }: FuturisticGridProps) {
  return (
    <div className={`absolute inset-0 ${className}`} style={{ opacity }}>
      {/* Horizontal lines */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`h-${i}`}
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
          style={{ top: `${(i * 5)}%` }}
          animate={{
            opacity: [0.05, 0.2, 0.05],
            scaleX: [0.9, 1.1, 0.9]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Vertical lines */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`v-${i}`}
          className="absolute h-full w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent"
          style={{ left: `${(i * 6.67)}%` }}
          animate={{
            opacity: [0.05, 0.15, 0.05],
            scaleY: [0.9, 1.05, 0.9]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Intersection points */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`point-${i}`}
          className="absolute w-1 h-1 bg-cyan-400/60 rounded-full"
          style={{
            left: `${Math.random() * 90 + 5}%`,
            top: `${Math.random() * 90 + 5}%`
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
            boxShadow: [
              '0 0 0px rgba(34, 211, 238, 0.3)',
              '0 0 10px rgba(34, 211, 238, 0.5)',
              '0 0 0px rgba(34, 211, 238, 0.3)'
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}