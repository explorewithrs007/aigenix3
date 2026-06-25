import React from 'react';
import { motion } from 'framer-motion';

const particles = [
  { left: '12%', top: '18%', delay: 0, size: 5 },
  { left: '74%', top: '14%', delay: 0.7, size: 4 },
  { left: '88%', top: '48%', delay: 1.1, size: 6 },
  { left: '22%', top: '72%', delay: 1.6, size: 4 },
  { left: '58%', top: '82%', delay: 2.1, size: 5 },
  { left: '42%', top: '34%', delay: 2.6, size: 3 }
];

export default function AnimatedGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]" aria-hidden="true">
      <motion.div
        className="hero-grid-mask absolute inset-0 opacity-60"
        animate={{ backgroundPosition: ['0px 0px', '48px 48px'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage:
            'linear-gradient(rgba(157, 124, 255, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(157, 124, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(110,59,255,0.22),transparent_34rem)]" />
      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-aigenix-secondary shadow-[0_0_24px_rgba(157,124,255,0.9)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size
          }}
          animate={{ y: [-10, 16, -10], opacity: [0.35, 1, 0.35], scale: [1, 1.5, 1] }}
          transition={{ duration: 5.5, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
