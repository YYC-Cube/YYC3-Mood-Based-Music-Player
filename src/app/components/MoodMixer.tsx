import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Shuffle } from 'lucide-react';
import { Mood } from './MoodRing';
import { NeumorphicButton } from './NeumorphicButton';
import { Slider } from './ui/slider';

interface MoodMixerProps {
  moods: Mood[];
  isOpen: boolean;
  onClose: () => void;
}

export function MoodMixer({ moods, isOpen, onClose }: MoodMixerProps) {
  const [selectedMood1, setSelectedMood1] = useState<Mood | null>(moods[0]);
  const [selectedMood2, setSelectedMood2] = useState<Mood | null>(moods[2]);
  const [mixRatio, setMixRatio] = useState([50]);

  if (!isOpen) return null;

  const getMixedGradient = () => {
    if (!selectedMood1 || !selectedMood2) return 'linear-gradient(135deg, #6366f1, #8b5cf6)';
    
    const ratio = mixRatio[0] / 100;
    return `linear-gradient(135deg, ${selectedMood1.color} 0%, ${selectedMood2.color} 100%)`;
  };

  const getMixedGlow = () => {
    if (!selectedMood1 || !selectedMood2) return '#8b5cf6';
    
    return selectedMood1.glowColor;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-6 w-full max-w-md border border-white/10"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl text-white">Mood Mixer</h2>
          <NeumorphicButton size="sm" onClick={onClose}>
            <X className="w-4 h-4 text-white" />
          </NeumorphicButton>
        </div>

        {/* Mood Selectors */}
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-white/70 text-sm mb-2">Primary Mood</p>
            <div className="grid grid-cols-3 gap-2">
              {moods.map(mood => (
                <motion.button
                  key={mood.id}
                  className={`
                    p-3 rounded-xl border text-center transition-all
                    ${selectedMood1?.id === mood.id 
                      ? 'border-white/50 bg-white/10' 
                      : 'border-white/20 bg-white/5'
                    }
                  `}
                  onClick={() => setSelectedMood1(mood)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="text-lg mb-1">{mood.icon}</div>
                  <div className="text-white/80 text-xs">{mood.name}</div>
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/70 text-sm mb-2">Secondary Mood</p>
            <div className="grid grid-cols-3 gap-2">
              {moods.map(mood => (
                <motion.button
                  key={mood.id}
                  className={`
                    p-3 rounded-xl border text-center transition-all
                    ${selectedMood2?.id === mood.id 
                      ? 'border-white/50 bg-white/10' 
                      : 'border-white/20 bg-white/5'
                    }
                  `}
                  onClick={() => setSelectedMood2(mood)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="text-lg mb-1">{mood.icon}</div>
                  <div className="text-white/80 text-xs">{mood.name}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Mix Ratio Slider */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/70 text-sm">{selectedMood1?.name}</span>
            <span className="text-white/70 text-sm">{selectedMood2?.name}</span>
          </div>
          <Slider
            value={mixRatio}
            onValueChange={setMixRatio}
            max={100}
            min={0}
            step={1}
            className="w-full"
          />
          <div className="text-center mt-2">
            <span className="text-white/80 text-sm">
              {mixRatio[0]}% - {100 - mixRatio[0]}%
            </span>
          </div>
        </div>

        {/* Preview */}
        <div className="mb-6">
          <p className="text-white/70 text-sm mb-3">Preview Mix</p>
          <motion.div
            className="h-32 rounded-2xl relative overflow-hidden"
            style={{
              background: getMixedGradient(),
              boxShadow: `0 0 30px ${getMixedGlow()}40`
            }}
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            {/* Morphing animation */}
            <svg className="absolute inset-0 w-full h-full opacity-60">
              <motion.path
                d="M20,50 Q50,20 80,50 T140,50"
                fill="none"
                stroke="white"
                strokeWidth="2"
                animate={{
                  d: [
                    "M20,50 Q50,20 80,50 T140,50",
                    "M20,60 Q50,30 80,60 T140,60",
                    "M20,50 Q50,20 80,50 T140,50"
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              />
            </svg>
            
            {/* Center icons */}
            <div className="absolute inset-0 flex items-center justify-center space-x-4">
              <span className="text-2xl opacity-80">{selectedMood1?.icon}</span>
              <span className="text-white/60">+</span>
              <span className="text-2xl opacity-80">{selectedMood2?.icon}</span>
            </div>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <motion.button
            className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-xl font-medium"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Play Mixed Mood
          </motion.button>
          
          <NeumorphicButton glowColor={getMixedGlow()}>
            <Shuffle className="w-5 h-5 text-white" />
          </NeumorphicButton>
        </div>
      </motion.div>
    </motion.div>
  );
}