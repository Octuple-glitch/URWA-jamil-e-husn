import { useEffect, useRef } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const PARTICLE_COUNT = 40;
const colors = [
  'rgba(255,179,198,0.7)', 'rgba(255,255,255,0.5)',
  'rgba(249,168,201,0.6)', 'rgba(255,214,224,0.5)',
  'rgba(212,212,255,0.3)',
];

export default function FloatingParticles() {
  const particles = useRef<Particle[]>(
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 25,
      color: colors[i % colors.length],
    }))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
      {particles.current.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `particleDrift ${p.duration}s ease-in ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
