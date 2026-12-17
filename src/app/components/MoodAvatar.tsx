import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mood } from './MoodRing';

interface MoodAvatarProps {
  currentMood: Mood | null;
  listeningHistory: string[];
  className?: string;
}

export function MoodAvatar({ currentMood, listeningHistory, className = '' }: MoodAvatarProps) {
  const [evolutionStage, setEvolutionStage] = useState(0);
  const [personalityTraits, setPersonalityTraits] = useState({
    energy: 50,
    creativity: 50,
    focus: 50,
    emotion: 50
  });

  useEffect(() => {
    // Simulate avatar evolution based on listening history
    const timer = setInterval(() => {
      setEvolutionStage(prev => (prev + 1) % 4);
      
      // Update personality traits based on mood usage
      if (currentMood) {
        setPersonalityTraits(prev => {
          const newTraits = { ...prev };
          
          switch (currentMood.id) {
            case 'energetic':
              newTraits.energy = Math.min(100, prev.energy + 2);
              break;
            case 'focus':
              newTraits.focus = Math.min(100, prev.focus + 2);
              break;
            case 'romantic':
            case 'sad':
              newTraits.emotion = Math.min(100, prev.emotion + 2);
              break;
            case 'happy':
              newTraits.creativity = Math.min(100, prev.creativity + 2);
              break;
          }
          
          return newTraits;
        });
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [currentMood, listeningHistory]);

  const getAvatarForm = () => {
    const { energy, creativity, focus, emotion } = personalityTraits;
    
    // Base form influenced by dominant traits
    if (energy > 70) return 'energetic'; // Sharp, angular
    if (focus > 70) return 'focused';    // Geometric, precise
    if (emotion > 70) return 'emotional'; // Organic, flowing
    if (creativity > 70) return 'creative'; // Abstract, morphing
    
    return 'balanced'; // Balanced circular form
  };

  const getAvatarColors = () => {
    if (!currentMood) return ['#8b5cf6', '#6366f1'];
    
    // Blend colors based on recent moods
    return [currentMood.glowColor, currentMood.color];
  };

  const avatarForm = getAvatarForm();
  const [color1, color2] = getAvatarColors();

  const formVariants = {
    energetic: {
      borderRadius: [
        '30% 70% 70% 30% / 30% 30% 70% 70%',
        '70% 30% 30% 70% / 70% 70% 30% 30%',
        '50% 50% 50% 50% / 80% 20% 80% 20%'
      ],
      rotate: [0, 120, 240, 360]
    },
    focused: {
      borderRadius: [
        '0% 0% 0% 0%',
        '20% 20% 20% 20%',
        '0% 100% 0% 100%',
        '50% 50% 50% 50%'
      ],
      rotate: [0, 90, 180, 270, 360]
    },
    emotional: {
      borderRadius: [
        '60% 40% 30% 70% / 60% 30% 70% 40%',
        '30% 60% 70% 40% / 50% 60% 30% 60%',
        '40% 60% 60% 40% / 60% 30% 60% 40%'
      ],
      scale: [1, 1.1, 0.9, 1]
    },
    creative: {
      borderRadius: [
        '80% 20% 55% 45% / 25% 75% 50% 50%',
        '20% 80% 45% 55% / 75% 25% 50% 50%',
        '50% 50% 80% 20% / 50% 50% 25% 75%',
        '50% 50% 20% 80% / 50% 50% 75% 25%'
      ],
      rotate: [0, 90, 180, 270, 360],
      scale: [1, 1.2, 0.8, 1.1, 1]
    },
    balanced: {
      borderRadius: ['50% 50% 50% 50%'],
      scale: [1, 1.05, 1],
      rotate: [0, 360]
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Main avatar body */}
      <motion.div
        className="w-16 h-16 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`,
          boxShadow: `0 0 20px ${color1}40, inset 0 0 20px rgba(255, 255, 255, 0.1)`
        }}
        variants={formVariants}
        animate={avatarForm}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Inner pattern based on personality */}
        <div className="absolute inset-2">
          {personalityTraits.energy > 50 && (
            <motion.div
              className="absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(circle, ${color1}60 0%, transparent 70%)`
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          
          {personalityTraits.focus > 50 && (
            <motion.div
              className="absolute inset-0 border-2 opacity-40"
              style={{ borderColor: color2 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          )}
          
          {personalityTraits.creativity > 50 && (
            <>
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full opacity-60"
                  style={{ 
                    backgroundColor: i % 2 === 0 ? color1 : color2,
                    left: `${25 + i * 25}%`,
                    top: `${25 + i * 15}%`
                  }}
                  animate={{
                    x: [0, 10, -5, 0],
                    y: [0, -8, 12, 0],
                    scale: [1, 1.5, 0.8, 1]
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                />
              ))}
            </>
          )}
        </div>

        {/* Mood indicator dot */}
        {currentMood && (
          <motion.div
            className="absolute top-1 right-1 w-3 h-3 rounded-full border border-white/30"
            style={{ backgroundColor: currentMood.glowColor }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          />
        )}
      </motion.div>

      {/* Evolution particles */}
      <AnimatePresence>
        {evolutionStage === 0 && (
          <>
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{ 
                  backgroundColor: color1,
                  left: '50%',
                  top: '50%',
                }}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  x: Math.cos(i * Math.PI / 3) * 30,
                  y: Math.sin(i * Math.PI / 3) * 30,
                  opacity: [0, 1, 0]
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2,
                  delay: i * 0.1
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Personality trait indicators */}
      <div className="absolute -bottom-8 left-0 right-0 flex justify-center space-x-1">
        {Object.entries(personalityTraits).map(([trait, value], i) => (
          <motion.div
            key={trait}
            className="w-1 rounded-full bg-white/20"
            style={{ height: '16px' }}
          >
            <motion.div
              className="w-full rounded-full"
              style={{ 
                backgroundColor: color1,
                height: `${(value / 100) * 16}px`
              }}
              initial={{ height: 0 }}
              animate={{ height: `${(value / 100) * 16}px` }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}