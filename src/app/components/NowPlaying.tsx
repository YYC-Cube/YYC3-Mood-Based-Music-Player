import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, ArrowLeft, Heart, Share, MoreHorizontal } from 'lucide-react';
import { NeumorphicButton } from './NeumorphicButton';
import { Mood } from './MoodRing';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HolographicOverlay } from './HolographicOverlay';
import { NeonParticleSystem } from './NeonParticleSystem';

interface NowPlayingProps {
  mood: Mood;
  onBack: () => void;
}

export function NowPlaying({ mood, onBack }: NowPlayingProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(45);
  const [duration] = useState(180);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    // Create floating particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, duration));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const visualizerVariants: Variants = {
    playing: {
      scale: [1, 1.1, 0.9, 1.05, 1],
      rotate: [0, 5, -5, 2, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    paused: {
      scale: 1,
      rotate: 0
    }
  };

  const waveVariants: Variants = {
    playing: {
      pathLength: [0, 1, 0],
      opacity: [0.3, 1, 0.3],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    paused: {
      pathLength: 0.5,
      opacity: 0.3
    }
  };

  return (
    <div 
      className="min-h-screen p-6 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 30% 70%, ${mood.glowColor}25 0%, transparent 50%),
          radial-gradient(circle at 70% 30%, ${mood.color}20 0%, transparent 50%),
          linear-gradient(135deg, #0a0a0a 0%, #1a0a2a 50%, #000000 100%)
        `
      }}
    >
      {/* Futuristic background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1752253604157-65fb42c30816?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2xvZ3JhcGhpYyUyMGRpZ2l0YWwlMjBpbnRlcmZhY2UlMjBzY2ktZml8ZW58MXx8fHwxNzU3MTkyMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Holographic interface"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
      </div>
      
      {/* Holographic overlay */}
      <HolographicOverlay intensity={0.6} />
      
      {/* Advanced particle system */}
      <NeonParticleSystem 
        count={40}
        colors={[mood.glowColor, mood.color, '#00ffff', '#ff0080', '#ffff00']}
      />
      
      {/* Data streams */}
      <div className="absolute inset-0">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent"
            style={{
              left: `${30 + i * 20}%`,
              height: '100%'
            }}
            animate={{
              backgroundPosition: ['0% 0%', '0% 100%']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <NeumorphicButton onClick={onBack} glowColor={mood.glowColor}>
          <ArrowLeft className="w-6 h-6 text-white" />
        </NeumorphicButton>
        
        <div className="text-center">
          <p className="text-white/60 text-sm">Now Playing</p>
          <p className="text-white font-medium capitalize">{mood.name} Vibes</p>
        </div>

        <NeumorphicButton glowColor={mood.glowColor}>
          <MoreHorizontal className="w-6 h-6 text-white" />
        </NeumorphicButton>
      </div>

      {/* Central Mood Visualizer */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <div className="relative">
          {/* Main visualizer */}
          <motion.div
            className="w-80 h-80 rounded-full relative"
            style={{
              background: mood.gradient,
              boxShadow: `0 0 60px ${mood.glowColor}40, 0 0 120px ${mood.glowColor}20`
            }}
            variants={visualizerVariants}
            animate={isPlaying ? "playing" : "paused"}
          >
            {/* Inner glow rings */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border opacity-40"
                style={{
                  borderColor: mood.glowColor,
                  inset: `${20 + i * 20}px`
                }}
                animate={{
                  scale: isPlaying ? [1, 1.1, 1] : 1,
                  opacity: isPlaying ? [0.2, 0.6, 0.2] : 0.2
                }}
                transition={{
                  duration: 2,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.3
                }}
              />
            ))}

            {/* Waveform visualization */}
            <svg 
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 320 320"
            >
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 45) * (Math.PI / 180);
                const x1 = 160 + Math.cos(angle) * 80;
                const y1 = 160 + Math.sin(angle) * 80;
                const x2 = 160 + Math.cos(angle) * 120;
                const y2 = 160 + Math.sin(angle) * 120;
                
                return (
                  <motion.line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={mood.glowColor}
                    strokeWidth="3"
                    strokeLinecap="round"
                    variants={waveVariants}
                    animate={isPlaying ? "playing" : "paused"}
                    style={{ transformOrigin: '160px 160px' }}
                  />
                );
              })}
            </svg>

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl">{mood.icon}</span>
            </div>
          </motion.div>

          {/* Floating waveforms */}
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-16 rounded-full opacity-60"
              style={{
                backgroundColor: mood.glowColor,
                left: `${50 + Math.cos(i * Math.PI / 3) * 200}px`,
                top: `${50 + Math.sin(i * Math.PI / 3) * 200}px`
              }}
              animate={{
                scaleY: isPlaying ? [0.5, 2, 0.5] : 0.5,
                opacity: isPlaying ? [0.3, 0.8, 0.3] : 0.3
              }}
              transition={{
                duration: 1,
                repeat: isPlaying ? Infinity : 0,
                delay: i * 0.1
              }}
            />
          ))}
        </div>
      </div>

      {/* Track Info */}
      <div className="text-center mb-8">
        <motion.h2 
          className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-2 font-bold"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Neural Symphony #2077
        </motion.h2>
        <p className="text-cyan-300/70 font-mono text-sm">SYNTH_COLLECTIVE.exe</p>
        <div className="flex items-center justify-center space-x-2 mt-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-300/70 text-xs font-mono">STREAMING LIVE</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8 px-4">
        <div className="flex items-center justify-between text-white/60 text-sm mb-2">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: mood.glowColor }}
            initial={{ width: '0%' }}
            animate={{ width: `${(currentTime / duration) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-8 mb-8">
        <NeumorphicButton glowColor={mood.glowColor}>
          <SkipBack className="w-6 h-6 text-white" />
        </NeumorphicButton>

        <NeumorphicButton 
          size="lg" 
          glowColor={mood.glowColor}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white" />
          ) : (
            <Play className="w-8 h-8 text-white ml-1" />
          )}
        </NeumorphicButton>

        <NeumorphicButton glowColor={mood.glowColor}>
          <SkipForward className="w-6 h-6 text-white" />
        </NeumorphicButton>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-center space-x-4">
        <NeumorphicButton glowColor={mood.glowColor}>
          <Heart className="w-5 h-5 text-white" />
        </NeumorphicButton>
        
        <NeumorphicButton glowColor={mood.glowColor}>
          <Share className="w-5 h-5 text-white" />
        </NeumorphicButton>
      </div>
    </div>
  );
}