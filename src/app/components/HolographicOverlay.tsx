import React from 'react';
import { motion } from 'motion/react';

interface HolographicOverlayProps {
  className?: string;
  intensity?: number;
}

export function HolographicOverlay({ className = '', intensity = 0.3 }: HolographicOverlayProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {/* Scan lines */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(0, 255, 255, ${intensity * 0.05}) 3px,
            rgba(0, 255, 255, ${intensity * 0.05}) 6px
          )`
        }}
      />
      
      {/* Chromatic aberration effect */}
      <div
        className="absolute inset-0 opacity-10 mix-blend-screen"
        style={{
          background: `
            radial-gradient(circle at 30% 20%, rgba(255, 0, 100, ${intensity * 0.5}) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, rgba(0, 255, 200, ${intensity * 0.5}) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(100, 100, 255, ${intensity * 0.5}) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Interference pattern */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 50% 50%, transparent 40%, rgba(0, 255, 255, ${intensity * 0.1}) 50%, transparent 60%)
          `,
          transform: 'rotate(45deg)'
        }}
        animate={{
          rotate: [45, 405],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear'
        }}
      />
      
      {/* Digital noise */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-px h-px bg-cyan-400/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 0.3 + Math.random() * 0.5,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}