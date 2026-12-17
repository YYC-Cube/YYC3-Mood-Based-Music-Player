import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock } from 'lucide-react';
import { Mood } from './MoodRing';
import { NeumorphicButton } from './NeumorphicButton';

interface TimelineEvent {
  id: string;
  mood: Mood;
  time: string;
  duration: string;
  songs: number;
}

interface MoodTimelineProps {
  moods: Mood[];
  isOpen: boolean;
  onClose: () => void;
}

export function MoodTimeline({ moods, isOpen, onClose }: MoodTimelineProps) {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  // Mock timeline data
  const timelineEvents: TimelineEvent[] = [
    { id: '1', mood: moods[0], time: '2:30 PM', duration: '45min', songs: 12 },
    { id: '2', mood: moods[3], time: '1:00 PM', duration: '30min', songs: 8 },
    { id: '3', mood: moods[1], time: '11:30 AM', duration: '60min', songs: 15 },
    { id: '4', mood: moods[2], time: '9:45 AM', duration: '25min', songs: 6 },
    { id: '5', mood: moods[4], time: 'Yesterday', duration: '90min', songs: 22 },
    { id: '6', mood: moods[5], time: 'Yesterday', duration: '40min', songs: 10 }
  ];

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-6 w-full max-w-lg h-[600px] border border-white/10 overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-white/70" />
            <h2 className="text-xl text-white">Mood Journey</h2>
          </div>
          <NeumorphicButton size="sm" onClick={onClose}>
            <X className="w-4 h-4 text-white" />
          </NeumorphicButton>
        </div>

        {/* Timeline */}
        <div className="relative h-full overflow-y-auto pb-20">
          {/* Glowing path line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-purple-500 to-blue-500 opacity-60" />
          
          <div className="space-y-6">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="relative flex items-start space-x-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Mood node */}
                <motion.div
                  className="relative z-10 cursor-pointer"
                  onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-white/20"
                    style={{
                      background: event.mood.gradient,
                      boxShadow: `0 0 20px ${event.mood.glowColor}40`
                    }}
                  >
                    <span className="text-xl">{event.mood.icon}</span>
                  </div>
                  
                  {/* Pulse animation */}
                  <motion.div
                    className="absolute inset-0 rounded-full opacity-30"
                    style={{ backgroundColor: event.mood.glowColor }}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.1, 0.3]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3
                    }}
                  />
                </motion.div>

                {/* Event info */}
                <div className="flex-1 min-w-0">
                  <motion.div
                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-medium capitalize">{event.mood.name}</h3>
                      <span className="text-white/60 text-sm">{event.time}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-white/70 text-sm">
                      <span>{event.duration}</span>
                      <span>•</span>
                      <span>{event.songs} songs</span>
                    </div>

                    <AnimatePresence>
                      {expandedEvent === event.id && (
                        <motion.div
                          className="mt-4 pt-4 border-t border-white/10"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <p className="text-white/70 text-sm mb-3">
                            {event.mood.description}
                          </p>
                          
                          {/* Mock song list */}
                          <div className="space-y-2">
                            {['Ethereal Waves', 'Cosmic Drift', 'Stellar Dreams'].map((song, i) => (
                              <div key={i} className="flex items-center space-x-2">
                                <div 
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: event.mood.glowColor }}
                                />
                                <span className="text-white/60 text-sm">{song}</span>
                              </div>
                            ))}
                          </div>
                          
                          <motion.button
                            className="mt-3 text-sm font-medium"
                            style={{ color: event.mood.glowColor }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Replay Session
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center justify-around text-center">
            <div>
              <p className="text-2xl text-white">4h 30m</p>
              <p className="text-white/60 text-sm">Total Today</p>
            </div>
            <div>
              <p className="text-2xl text-white">73</p>
              <p className="text-white/60 text-sm">Songs Played</p>
            </div>
            <div>
              <p className="text-2xl text-white">6</p>
              <p className="text-white/60 text-sm">Mood Changes</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}