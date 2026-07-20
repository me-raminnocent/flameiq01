"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: 6 + (index % 4) * 6,
  left: `${(index * 7) % 100}%`,
  delay: index * 0.35,
  duration: 6 + (index % 6),
}));

export function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-mesh" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/20 shadow-[0_0_30px_rgba(56,189,248,0.35)]"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: `${(particle.id * 13) % 100}%`,
          }}
          animate={{
            y: [0, -36, 0],
            x: [0, particle.id % 2 === 0 ? 12 : -12, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
