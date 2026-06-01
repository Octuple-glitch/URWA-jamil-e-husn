import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';

interface ApologyPageProps {
  onEnter: () => void;
}

const apologyLines = [
  "I'm sorry for downloading your picture when you asked me not to.",
  'You forgave me with a heart so kind it still amazes me.',
  'I wanted this little corner of the internet to start with honesty.',
  'Thank you for giving me another chance, Urwa.',
];

export default function ApologyPage({ onEnter }: ApologyPageProps) {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [showContent, setShowContent] = useState(false);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [showEnter, setShowEnter] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (currentLine >= apologyLines.length) {
      const t = setTimeout(() => setShowEnter(true), 750);
      return () => clearTimeout(t);
    }
    const line = apologyLines[currentLine];
    if (charIndex < line.length) {
      const t = setTimeout(() => {
        setDisplayedText(line.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 38);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, currentLine]);
        setDisplayedText('');
        setCharIndex(0);
        setCurrentLine((n) => n + 1);
      }, 950);
      return () => clearTimeout(t);
    }
  }, [currentLine, charIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-12 px-4 overflow-hidden">
      {/* CENTER APOLOGY */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            className="relative z-10 w-full max-w-2xl px-4"
            initial={{ opacity: 0, y: 38 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <div
              className="relative rounded-3xl p-10 md:p-16 overflow-hidden transition-all duration-700"
              style={{
                background: isLily
                  ? 'linear-gradient(160deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)'
                  : 'linear-gradient(160deg, rgba(50,40,70,0.12) 0%, rgba(30,20,50,0.04) 100%)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                border: isLily
                  ? '1px solid rgba(255,255,255,0.16)'
                  : '1px solid rgba(100,80,130,0.18)',
                boxShadow: isLily
                  ? '0 0 100px rgba(255,255,255,0.07), inset 0 1px 0 rgba(255,255,255,0.07)'
                  : '0 0 80px rgba(80,60,100,0.1), inset 0 1px 0 rgba(255,255,255,0.04)',
              }}
            >
              {/* Ambient bloom */}
              <div
                className="absolute inset-0 -z-10 blur-3xl transition-all duration-700"
                style={{
                  background: isLily
                    ? 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.1), transparent 55%)'
                    : 'radial-gradient(ellipse at 50% 30%, rgba(255,130,160,0.06), transparent 55%)',
                }}
              />

              {/* Corner flourishes */}
              <CornerFlourish className="absolute top-5 left-5" isLily={isLily} />
              <CornerFlourish className="absolute top-5 right-5 scale-x-[-1]" isLily={isLily} />
              <CornerFlourish className="absolute bottom-5 left-5 rotate-180 scale-x-[-1]" isLily={isLily} />
              <CornerFlourish className="absolute bottom-5 right-5 rotate-180" isLily={isLily} />

              {/* Title */}
              <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.35 }}
              >
                <p
                  className="tracking-[0.5em] text-xs uppercase mb-4 transition-colors duration-700"
                  style={{
                    fontFamily: 'Lato, sans-serif',
                    fontWeight: 300,
                    color: isLily ? 'rgba(255,255,255,0.45)' : 'rgba(200,170,220,0.45)',
                  }}
                >
                  a moment of honesty
                </p>
                <div
                  className="w-16 h-px mx-auto transition-all duration-700"
                  style={{
                    background: isLily
                      ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(180,140,210,0.35), transparent)',
                  }}
                />
              </motion.div>

              {/* Apology lines */}
              <div className="space-y-5 mb-4">
                {visibleLines.map((lineIdx) => (
                  <motion.p
                    key={lineIdx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    style={{
                      fontFamily: 'Lato, sans-serif',
                      fontWeight: 300,
                      fontSize: '1.05rem',
                      lineHeight: 1.75,
                      letterSpacing: '0.02em',
                      color: isLily ? 'rgba(255,255,255,0.82)' : 'rgba(230,210,245,0.82)',
                      textAlign: 'center',
                    }}
                  >
                    {apologyLines[lineIdx]}
                  </motion.p>
                ))}
                {currentLine < apologyLines.length && (
                  <p
                    style={{
                      fontFamily: 'Lato, sans-serif',
                      fontWeight: 300,
                      fontSize: '1.05rem',
                      lineHeight: 1.75,
                      letterSpacing: '0.02em',
                      color: isLily ? 'rgba(255,255,255,0.82)' : 'rgba(230,210,245,0.82)',
                      textAlign: 'center',
                    }}
                  >
                    {displayedText}
                    <span style={{ display: 'inline-block', width: '2px', height: '1.15em', background: isLily ? 'rgba(255,255,255,0.75)' : 'rgba(255,182,193,0.75)', marginLeft: '1px', verticalAlign: 'text-bottom', animation: 'blink 0.65s step-end infinite' }} />
                  </p>
                )}
              </div>

              {/* ENTER button */}
              <AnimatePresence>
                {showEnter && (
                  <motion.div
                    className="flex justify-center mt-12"
                    initial={{ opacity: 0, y: 25, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                  >
                    <motion.button
                      onClick={onEnter}
                      className="relative px-12 py-4 rounded-full overflow-hidden transition-all duration-300"
                      style={{
                        fontFamily: 'Lato, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.85rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        background: isLily
                          ? 'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 100%)'
                          : 'linear-gradient(135deg, rgba(255,130,160,0.14) 0%, rgba(200,80,120,0.08) 100%)',
                        border: isLily
                          ? '1px solid rgba(255,255,255,0.35)'
                          : '1px solid rgba(255,182,193,0.32)',
                        color: isLily
                          ? 'rgba(255,252,255,0.95)'
                          : 'rgba(255,210,225,0.95)',
                        cursor: 'pointer',
                      }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: isLily
                          ? '0 0 55px rgba(255,255,255,0.25), 0 0 110px rgba(255,255,255,0.1)'
                          : '0 0 55px rgba(255,130,160,0.25), 0 0 110px rgba(255,130,160,0.1)',
                        borderColor: isLily ? 'rgba(255,255,255,0.55)' : 'rgba(255,182,193,0.55)',
                      }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <span className="absolute inset-0" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', animation: 'shimmer 3s ease-in-out infinite' }} />
                      <span className="relative z-10">Enter</span>
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function CornerFlourish({ className, isLily }: { className?: string; isLily: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" className={className} style={{ opacity: isLily ? 0.35 : 0.22 }}>
      <path d="M2,2 L11,2 M2,2 L2,11" stroke={isLily ? 'rgba(255,255,255,0.7)' : 'rgba(140,120,170,0.55)'} strokeWidth="1" fill="none" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2" fill={isLily ? 'rgba(255,255,255,0.5)' : 'rgba(140,120,170,0.35)'} />
    </svg>
  );
}
