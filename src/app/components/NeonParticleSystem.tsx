import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

interface NeonParticleSystemProps {
  count?: number;
  colors?: string[];
  className?: string;
}

export function NeonParticleSystem({ 
  count = 15, 
  colors = ['#00ffff', '#ff0080', '#8000ff', '#00ff40'],
  className = ''
}: NeonParticleSystemProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const initialParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 4 + 1,
      life: 1
    }));

    setParticles(initialParticles);

    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => {
        let newX = particle.x + particle.vx;
        let newY = particle.y + particle.vy;
        let newVx = particle.vx;
        let newVy = particle.vy;

        // Bounce off edges
        if (newX <= 0 || newX >= 100) {
          newVx = -particle.vx;
          newX = Math.max(0, Math.min(100, newX));
        }
        if (newY <= 0 || newY >= 100) {
          newVy = -particle.vy;
          newY = Math.max(0, Math.min(100, newY));
        }

        return {
          ...particle,
          x: newX,
          y: newY,
          vx: newVx,
          vy: newVy
        };
      }));
    }, 50);

    return () => clearInterval(interval);
  }, [count, colors]);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {particles.map((particle, i) => (
        <React.Fragment key={particle.id}>
          {/* Main particle */}
          <motion.div
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              filter: 'blur(0.5px)'
            }}
            animate={{
              scale: [0.9, 1.1, 0.9],
              opacity: [0.4, 0.7, 0.4],
              boxShadow: [
                `0 0 0px ${particle.color}`,
                `0 0 10px ${particle.color}60`,
                `0 0 0px ${particle.color}`
              ]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
          
          {/* Particle trail */}
          <motion.div
            className="absolute rounded-full opacity-40"
            style={{
              left: `${particle.x - particle.vx * 10}%`,
              top: `${particle.y - particle.vy * 10}%`,
              width: `${particle.size * 0.5}px`,
              height: `${particle.size * 0.5}px`,
              backgroundColor: particle.color,
              filter: 'blur(1px)'
            }}
            animate={{
              opacity: [0.2, 0.05, 0.2]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
          />
          
          {/* Connection lines to nearby particles */}
          {particles.slice(i + 1).map(otherParticle => {
            const distance = Math.sqrt(
              Math.pow(particle.x - otherParticle.x, 2) + 
              Math.pow(particle.y - otherParticle.y, 2)
            );
            
            if (distance < 20) {
              return (
                <svg
                  key={`line-${particle.id}-${otherParticle.id}`}
                  className="absolute inset-0 w-full h-full"
                  style={{ pointerEvents: 'none' }}
                >
                  <motion.line
                    x1={`${particle.x}%`}
                    y1={`${particle.y}%`}
                    x2={`${otherParticle.x}%`}
                    y2={`${otherParticle.y}%`}
                    stroke={particle.color}
                    strokeWidth="0.5"
                    strokeOpacity={0.3}
                    animate={{
                      strokeOpacity: [0.05, 0.2, 0.05]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </svg>
              );
            }
            return null;
          })}
        </React.Fragment>
      ))}
    </div>
  );
}