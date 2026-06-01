import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { useEffect, useState } from 'react';

interface IntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: IntroProps) {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Total sequence: "For You" fades in at 0.2s, "URWA" at 0.6s, underline at 1.0s
    // Start exit at 2.6s → fully gone by ~3.5s
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 2600);

    const doneTimer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 3400);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.03 : 1 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          style={{
            background: isLily
              ? 'radial-gradient(ellipse at center, #14101a 0%, #0d0a12 45%, #080609 100%)'
              : 'radial-gradient(ellipse at center, #0c0810 0%, #08050c 45%, #040306 100%)',
          }}
        >
          {/* Ambient rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[160, 260, 360].map((size, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border"
                style={{
                  width: size,
                  height: size,
                  borderColor: isLily
                    ? `rgba(255,255,255,${0.055 - i * 0.012})`
                    : `rgba(120,100,140,${0.045 - i * 0.01})`,
                }}
                animate={{ scale: [1, 1.06, 1], opacity: [0.25, 0.55, 0.25] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.7, ease: 'easeInOut' }}
              />
            ))}
          </div>

          {/* Light particles floating */}
          {[...Array(18)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${15 + (i * 37.3) % 70}%`,
                top: `${15 + (i * 53.7) % 70}%`,
                width: `${(i % 3) * 0.5 + 1.5}px`,
                height: `${(i % 3) * 0.5 + 1.5}px`,
                background: isLily
                  ? 'rgba(255,255,255,0.65)'
                  : 'rgba(180,160,200,0.45)',
                filter: 'blur(0.5px)',
              }}
              animate={{
                y: [0, -25, 0],
                opacity: [0.2, 0.7, 0.2],
                scale: [0.9, 1.15, 0.9],
              }}
              transition={{
                duration: (i % 4) + 5,
                repeat: Infinity,
                delay: (i % 3),
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Main hero text */}
          <div className="text-center relative z-10">
            {/* For You */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontFamily: 'Lato, sans-serif',
                fontSize: 'clamp(0.85rem, 2.5vw, 1.1rem)',
                fontWeight: 300,
                letterSpacing: '0.4em',
                color: isLily
                  ? 'rgba(255,245,248,0.5)'
                  : 'rgba(160,140,180,0.45)',
                textTransform: 'uppercase',
              }}
            >
              For You
            </motion.p>

            {/* URWA */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(4rem, 15vw, 9rem)',
                fontWeight: 300,
                fontStyle: 'italic',
                color: isLily
                  ? 'rgba(255,252,255,0.97)'
                  : 'rgba(255,245,255,0.94)',
                letterSpacing: '0.15em',
                marginTop: '12px',
                textShadow: isLily
                  ? '0 0 80px rgba(255,255,255,0.35), 0 0 160px rgba(255,255,255,0.12)'
                  : '0 0 60px rgba(200,180,220,0.25), 0 0 120px rgba(150,130,180,0.1)',
              }}
            >
              URWA
            </motion.h1>

            {/* Subtle underline */}
            <motion.div
              className="mx-auto mt-5"
              style={{
                width: '100px',
                height: '1px',
                background: isLily
                  ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)'
                  : 'linear-gradient(90deg, transparent, rgba(160,140,180,0.3), transparent)',
              }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            />
          </div>

          {/* Falling petals */}
          {[...Array(14)].map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${(i / 14) * 100}%`,
                top: '-20px',
                animation: `petalFall ${12 + i * 1.2}s linear ${i * 1.5}s infinite`,
              }}
            >
              <svg width="11" height="11" viewBox="-12 -14 24 28" style={{ opacity: 0.45 }}>
                <path d="M0,-10 C5,-8 8,-3 8,2 C8,7 5,10 0,10 C-5,10 -8,7 -8,2 C-8,-3 -5,-8 0,-10 Z" fill={isLily ? '#ffd0e0' : '#c0a0b0'} />
              </svg>
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
