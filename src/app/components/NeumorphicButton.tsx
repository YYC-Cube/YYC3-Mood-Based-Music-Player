import React from 'react';
import { motion } from 'motion/react';

interface NeumorphicButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  glowColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function NeumorphicButton({ 
  children, 
  onClick, 
  className = '', 
  glowColor = '#7c3aed',
  size = 'md'
}: NeumorphicButtonProps) {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  return (
    <motion.button
      onClick={onClick}
      className={`
        ${sizeClasses[size]} 
        rounded-full 
        bg-gradient-to-br from-white/20 to-white/5 
        backdrop-blur-md 
        border border-white/10 
        shadow-lg shadow-black/20
        flex items-center justify-center
        transition-all duration-200
        relative overflow-hidden
        ${className}
      `}
      whileHover={{ 
        scale: 1.05,
        boxShadow: `0 0 20px ${glowColor}40, 0 0 40px ${glowColor}20, 0 0 60px ${glowColor}10`
      }}
      whileTap={{ scale: 0.95 }}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255, 255, 255, 0.1), 
                   inset 0 -1px 0 rgba(0, 0, 0, 0.1),
                   0 4px 16px rgba(0, 0, 0, 0.2),
                   0 0 10px ${glowColor}20`
      }}
    >
      {/* Holographic overlay */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-20"
        style={{
          background: `conic-gradient(from 0deg, ${glowColor}40, transparent, ${glowColor}40)`
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      
      {/* Scan line effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}30, transparent)`
        }}
        animate={{ x: [-100, 100] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
      
      <div className="relative z-10">{children}</div>
    </motion.button>
  );
}