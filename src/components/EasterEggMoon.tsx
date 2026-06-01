import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const secretLines = [
  "You found it.",
  "The secret corner.",
  "The one that wasn't meant to be found easily.",
  "",
  "This wasn't in the plan.",
  "But you clicked the moon.",
  "And something about that feels very you.",
  "",
  "So here is something that wasn't going anywhere else:",
  "",
  "I think about you in between things.",
  "In the quiet spaces between moments.",
  "When a song comes on and I don't know the name.",
  "When the sky does something beautiful and there's no one to tell.",
  "I always want to tell you.",
  "",
  "You're my favourite thought.",
  "The one I keep coming back to.",
  "",
  "— Hamid 🌙",
];

interface EasterEggProps {
  onClose: () => void;
}

function EasterEggModal({ onClose }: EasterEggProps) {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [showClose, setShowClose] = useState(false);

  useEffect(() => {
    if (currentLine >= secretLines.length) {
      setTimeout(() => setShowClose(true), 600);
      return;
    }
    const line = secretLines[currentLine];
    if (!line) {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, currentLine]);
        setCurrentLine((n) => n + 1);
        setDisplayedText('');
        setCharIndex(0);
      }, 300);
      return () => clearTimeout(t);
    }
    if (charIndex < line.length) {
      const t = setTimeout(() => {
        setDisplayedText(line.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 40);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, currentLine]);
        setDisplayedText('');
        setCharIndex(0);
        setCurrentLine((n) => n + 1);
      }, 900);
      return () => clearTimeout(t);
    }
  }, [currentLine, charIndex]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-5 py-10"
      style={{ background: isLily ? 'rgba(20,8,20,0.93)' : 'rgba(5,4,12,0.96)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget && showClose) onClose(); }}
    >
      {/* Stars bg */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 28 }).map((_, i) => (
          <motion.div key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              background: 'rgba(255,220,240,0.6)',
            }}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      <motion.div
        className="relative w-full max-w-lg rounded-3xl p-10 md:p-14 text-center overflow-y-auto"
        style={{
          maxHeight: '85vh',
          background: isLily
            ? 'linear-gradient(160deg, rgba(255,200,220,0.07) 0%, rgba(255,180,210,0.03) 100%)'
            : 'linear-gradient(160deg, rgba(40,30,60,0.1) 0%, rgba(20,15,40,0.05) 100%)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: isLily ? '1px solid rgba(255,180,210,0.2)' : '1px solid rgba(120,100,160,0.18)',
          boxShadow: isLily ? '0 0 120px rgba(255,130,180,0.1)' : '0 0 100px rgba(80,60,120,0.12)',
        }}
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Moon icon */}
        <motion.div
          className="mx-auto mb-8"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: '2.8rem', lineHeight: 1 }}
        >
          🌙
        </motion.div>

        <div className="text-left space-y-0.5">
          {visibleLines.map((lineIdx) => (
            <motion.p key={lineIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontStyle: secretLines[lineIdx] === '' ? 'normal' : 'italic',
                fontWeight: 300,
                fontSize: secretLines[lineIdx] === '' ? '0.5rem' : lineIdx === 0 ? 'clamp(1.2rem, 3vw, 1.5rem)' : 'clamp(0.95rem, 2.4vw, 1.1rem)',
                color: lineIdx === 0
                  ? (isLily ? 'rgba(255,220,235,0.97)' : 'rgba(255,215,230,0.97)')
                  : secretLines[lineIdx].startsWith('—')
                    ? (isLily ? 'rgba(255,180,210,0.7)' : 'rgba(255,182,193,0.65)')
                    : secretLines[lineIdx] === ''
                      ? 'transparent'
                      : (isLily ? 'rgba(235,205,222,0.85)' : 'rgba(205,188,208,0.82)'),
                lineHeight: secretLines[lineIdx] === '' ? 1.2 : 1.9,
                textAlign: 'center',
              }}>
              {secretLines[lineIdx] || '\u00A0'}
            </motion.p>
          ))}
          {currentLine < secretLines.length && secretLines[currentLine] && (
            <p style={{
              fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300,
              fontSize: currentLine === 0 ? 'clamp(1.2rem, 3vw, 1.5rem)' : 'clamp(0.95rem, 2.4vw, 1.1rem)',
              color: isLily ? 'rgba(235,205,222,0.85)' : 'rgba(205,188,208,0.82)',
              lineHeight: 1.9, textAlign: 'center',
            }}>
              {displayedText}
              <span style={{ display: 'inline-block', width: '2px', height: '1.05em', background: isLily ? 'rgba(255,180,210,0.8)' : 'rgba(255,182,193,0.75)', marginLeft: '1px', verticalAlign: 'text-bottom', animation: 'blink 0.6s step-end infinite' }} />
            </p>
          )}
        </div>

        <AnimatePresence>
          {showClose && (
            <motion.button
              onClick={onClose}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-10 px-8 py-3 rounded-full"
              style={{
                fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.78rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                background: isLily ? 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.04))' : 'linear-gradient(135deg, rgba(255,130,160,0.12), rgba(200,80,120,0.07))',
                border: isLily ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,182,193,0.25)',
                color: isLily ? 'rgba(255,252,255,0.8)' : 'rgba(255,210,225,0.8)',
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
            >
              Close
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// The little moon that floats on screen and triggers the egg
export default function EasterEggMoon() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [found, setFound] = useState(false);

  const handleClick = () => {
    setFound(true);
    setOpen(true);
  };

  return (
    <>
      {/* Floating moon trigger */}
      <motion.button
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="fixed z-40"
        style={{
          bottom: '5.5rem',
          left: '1.25rem',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '6px',
          borderRadius: '50%',
        }}
        animate={{
          y: [0, -8, 0],
          rotate: hovered ? [0, -15, 15, 0] : 0,
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 0.5 },
        }}
        title=""
      >
        <motion.div
          style={{
            fontSize: '1.5rem',
            lineHeight: 1,
            filter: hovered
              ? `drop-shadow(0 0 10px ${isLily ? 'rgba(255,180,210,0.8)' : 'rgba(200,180,255,0.7)'})`
              : `drop-shadow(0 0 4px ${isLily ? 'rgba(255,180,210,0.3)' : 'rgba(200,180,255,0.25)'})`,
            transition: 'filter 0.3s',
            opacity: found ? 0.45 : 0.7,
          }}
        >
          🌙
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && <EasterEggModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
