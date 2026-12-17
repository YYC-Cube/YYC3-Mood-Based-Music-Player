import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Shuffle, Clock, User, Camera, Sliders, Users, Zap, Cpu, Radio } from 'lucide-react';
import { MoodRing, type Mood } from './components/MoodRing';
import { MoodTransition } from './components/MoodTransition';
import { NowPlaying } from './components/NowPlaying';
import { MoodMixer } from './components/MoodMixer';
import { MoodTimeline } from './components/MoodTimeline';
import { MoodAvatar } from './components/MoodAvatar';
import { NeumorphicButton } from './components/NeumorphicButton';
import { FuturisticGrid } from './components/FuturisticGrid';
import { HolographicOverlay } from './components/HolographicOverlay';
import { NeonParticleSystem } from './components/NeonParticleSystem';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

const moods: Mood[] = [
  {
    id: 'happy',
    name: 'Euphoric',
    color: '#00ffff',
    gradient: 'linear-gradient(135deg, #00ffff 0%, #ff0080 50%, #ffff00 100%)',
    glowColor: '#00ffff',
    icon: '⚡',
    description: 'Neural surge of pure joy'
  },
  {
    id: 'chill',
    name: 'Zen Mode',
    color: '#8a2be2',
    gradient: 'linear-gradient(135deg, #8a2be2 0%, #4169e1 50%, #00bfff 100%)',
    glowColor: '#8a2be2',
    icon: '🌊',
    description: 'Digital tranquility flows'
  },
  {
    id: 'energetic',
    name: 'Overdrive',
    color: '#ff4500',
    gradient: 'linear-gradient(135deg, #ff4500 0%, #ff1493 50%, #ffff00 100%)',
    glowColor: '#ff4500',
    icon: '🔥',
    description: 'Maximum power output'
  },
  {
    id: 'sad',
    name: 'Blue Circuit',
    color: '#0066cc',
    gradient: 'linear-gradient(135deg, #0066cc 0%, #001a66 50%, #000033 100%)',
    glowColor: '#0099ff',
    icon: '💧',
    description: 'Processing melancholy data'
  },
  {
    id: 'romantic',
    name: 'Love Protocol',
    color: '#ff1493',
    gradient: 'linear-gradient(135deg, #ff1493 0%, #ff69b4 50%, #ffc0cb 100%)',
    glowColor: '#ff1493',
    icon: '💖',
    description: 'Hearts sync frequency'
  },
  {
    id: 'focus',
    name: 'Neural Link',
    color: '#00ff7f',
    gradient: 'linear-gradient(135deg, #00ff7f 0%, #32cd32 50%, #228b22 100%)',
    glowColor: '#00ff7f',
    icon: '🧠',
    description: 'Enhanced cognitive mode'
  }
];

export default function App() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'playing'>('home');
  const [showMixer, setShowMixer] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [listeningHistory] = useState(['happy', 'chill', 'focus']);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    setIsTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setIsTransitioning(false);
    setCurrentScreen('playing');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedMood(null);
  };

  const handleAIDetection = () => {
    setIsDetecting(true);
    setTimeout(() => {
      // Simulate AI detection result
      const detectedMood = moods[Math.floor(Math.random() * moods.length)];
      setSelectedMood(detectedMood);
      setIsDetecting(false);
      setIsTransitioning(true);
    }, 3000);
  };

  const currentMoodForBg = selectedMood || moods[0];

  return (
    <div 
      className="min-h-screen relative overflow-hidden transition-all duration-1000"
      style={{
        background: `
          radial-gradient(circle at 20% 80%, ${currentMoodForBg.glowColor}20 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, ${currentMoodForBg.color}15 0%, transparent 50%),
          linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 50%, #000000 100%)
        `
      }}
    >
      {/* Futuristic background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1739184523594-564cb9b61126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbmVvbiUyMGN5YmVycHVuayUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3MTkyMDY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Futuristic background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>
      
      {/* Holographic overlay */}
      <HolographicOverlay intensity={0.2} />
      
      {/* Futuristic grid */}
      <FuturisticGrid opacity={0.08} />
      
      {/* Neon particle system */}
      <NeonParticleSystem 
        count={15}
        colors={[currentMoodForBg.glowColor, currentMoodForBg.color, '#00ffff', '#ff0080']}
      />
      
      {/* Additional sci-fi elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating holographic elements */}
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={`holo-${i}`}
            className="absolute opacity-20"
            style={{
              left: `${20 + i * 20}%`,
              top: `${30 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeInOut"
            }}
          >
            <div className="w-4 h-4 border border-cyan-400/30 rotate-45" />
          </motion.div>
        ))}
        
        {/* Data streams */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent opacity-50"
            style={{
              left: `${30 + i * 20}%`,
              height: '100%'
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <div className="relative z-10 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
              <div className="relative">
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-lg opacity-20 blur-sm"
                  animate={{
                    scale: [1, 1.02, 1],
                    opacity: [0.2, 0.3, 0.2]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative bg-black/50 backdrop-blur-sm rounded-lg p-4 border border-cyan-400/30">
                  <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-2 font-bold">
                    NEURAL BEATS
                  </h1>
                  <div className="flex items-center space-x-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <p className="text-cyan-300/80 text-sm font-mono">Initialize mood protocol...</p>
                    <motion.div
                      className="w-2 h-2 bg-cyan-400 rounded-full"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full opacity-30 blur-sm" />
                <MoodAvatar 
                  currentMood={selectedMood}
                  listeningHistory={listeningHistory}
                  className="relative"
                />
              </div>
            </div>

            {/* AI Mood Detection */}
            <div className="mb-8">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-sm" />
                <NeumorphicButton
                  onClick={handleAIDetection}
                  className="w-full h-24 relative overflow-hidden bg-black/40 border-cyan-400/30"
                  glowColor="#00ffff"
                >
                  {isDetecting ? (
                    <div className="flex flex-col items-center relative z-10">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Radio className="w-8 h-8 text-cyan-400 mb-2" />
                      </motion.div>
                      <span className="text-cyan-300 text-sm font-mono">NEURAL SCAN ACTIVE...</span>
                      {/* Advanced scanning effect */}
                      <div className="absolute inset-0">
                        {Array.from({ length: 2 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 rounded-3xl border border-cyan-400/20"
                            animate={{
                              scale: [1, 1.3, 1.6],
                              opacity: [0.3, 0.1, 0]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: i * 1.5,
                              ease: "easeOut"
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center relative z-10">
                      <div className="relative">
                        <Zap className="w-8 h-8 text-cyan-400 mb-2" />
                        <div className="absolute -inset-1 bg-cyan-400/20 rounded-full blur-sm" />
                      </div>
                      <span className="text-cyan-300 text-sm font-mono">NEURAL SCAN INTERFACE</span>
                      <span className="text-cyan-500/70 text-xs font-mono mt-1">TAP TO INITIALIZE</span>
                    </div>
                  )}
                </NeumorphicButton>
              </motion.div>
            </div>

            {/* Mood Rings Grid */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              {moods.map((mood, index) => (
                <MoodRing
                  key={mood.id}
                  mood={mood}
                  isSelected={selectedMood?.id === mood.id}
                  onClick={() => handleMoodSelect(mood)}
                  index={index}
                />
              ))}
            </div>

            {/* Feature buttons */}
            <div className="grid grid-cols-4 gap-4">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <NeumorphicButton
                  onClick={() => setShowMixer(true)}
                  glowColor="#8b5cf6"
                  className="flex flex-col items-center p-4 h-20 w-full bg-black/30 border-purple-500/30"
                >
                  <Sliders className="w-5 h-5 text-purple-400 mb-1" />
                  <span className="text-purple-300 text-xs font-mono">MIXER</span>
                </NeumorphicButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <NeumorphicButton
                  onClick={() => setShowTimeline(true)}
                  glowColor="#06b6d4"
                  className="flex flex-col items-center p-4 h-20 w-full bg-black/30 border-cyan-500/30"
                >
                  <Clock className="w-5 h-5 text-cyan-400 mb-1" />
                  <span className="text-cyan-300 text-xs font-mono">LOG</span>
                </NeumorphicButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <NeumorphicButton
                  glowColor="#10b981"
                  className="flex flex-col items-center p-4 h-20 w-full bg-black/30 border-green-500/30"
                >
                  <Users className="w-5 h-5 text-green-400 mb-1" />
                  <span className="text-green-300 text-xs font-mono">SYNC</span>
                </NeumorphicButton>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <NeumorphicButton
                  glowColor="#f59e0b"
                  className="flex flex-col items-center p-4 h-20 w-full bg-black/30 border-yellow-500/30"
                >
                  <Shuffle className="w-5 h-5 text-yellow-400 mb-1" />
                  <span className="text-yellow-300 text-xs font-mono">CHAOS</span>
                </NeumorphicButton>
              </motion.div>
            </div>
          </div>
        )}

        {currentScreen === 'playing' && selectedMood && (
          <NowPlaying mood={selectedMood} onBack={handleBackToHome} />
        )}
      </AnimatePresence>

      {/* Mood Transition Animation */}
      <MoodTransition
        mood={selectedMood}
        isActive={isTransitioning}
        onComplete={handleTransitionComplete}
      />

      {/* Mood Mixer Modal */}
      <AnimatePresence>
        {showMixer && (
          <MoodMixer
            moods={moods}
            isOpen={showMixer}
            onClose={() => setShowMixer(false)}
          />
        )}
      </AnimatePresence>

      {/* Mood Timeline Modal */}
      <AnimatePresence>
        {showTimeline && (
          <MoodTimeline
            moods={moods}
            isOpen={showTimeline}
            onClose={() => setShowTimeline(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}