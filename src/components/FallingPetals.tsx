import { useRef } from 'react';

interface Petal {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  opacity: number;
  rotation: number;
  shape: number;
}

const PETAL_COUNT = 55;

function createPetal(id: number): Petal {
  return {
    id,
    x: Math.random() * 100,
    size: Math.random() * 22 + 14,   // 14–36px range (bigger, spring-like)
    duration: Math.random() * 14 + 9,
    delay: Math.random() * 22,
    swayDuration: Math.random() * 5 + 3,
    opacity: Math.random() * 0.5 + 0.5,
    rotation: Math.random() * 360,
    shape: Math.floor(Math.random() * 4),
  };
}

const petalPaths = [
  // rounded oval
  'M0,-12 C6,-9 9,-3 9,3 C9,9 6,12 0,12 C-6,12 -9,9 -9,3 C-9,-3 -6,-9 0,-12 Z',
  // slightly asymmetric
  'M0,-14 C5,-9 10,0 7,9 C5,14 -5,14 -7,9 C-10,0 -5,-9 0,-14 Z',
  // heart-ish
  'M0,-11 C7,-7 11,2 8,9 C6,13 -6,13 -8,9 C-11,2 -7,-7 0,-11 Z',
  // thin elongated
  'M0,-15 C3,-10 5,0 4,10 C3,14 -3,14 -4,10 C-5,0 -3,-10 0,-15 Z',
];

const petalColors = [
  '#ffb3c6', '#ff85a1', '#ffc0cb', '#ffd6e0',
  '#f9a8c9', '#fbaed2', '#fdd0e0', '#ff99bb',
  '#ffadc5', '#ffcce0', '#ff8fae', '#ffc8d8',
  '#ffe0ee', '#ff7da0', '#ffd4e8', '#ffa0be',
];

export default function FallingPetals() {
  const petals = useRef<Petal[]>(
    Array.from({ length: PETAL_COUNT }, (_, i) => createPetal(i))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.current.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: '-70px',
            animation: `petalFall ${p.duration}s linear ${p.delay}s infinite, petalSway ${p.swayDuration}s ease-in-out ${p.delay}s infinite`,
          }}
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="-12 -16 24 32"
            style={{
              opacity: p.opacity,
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            <path
              d={petalPaths[p.shape]}
              fill={petalColors[p.id % petalColors.length]}
              style={{ filter: 'blur(0.4px)' }}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
