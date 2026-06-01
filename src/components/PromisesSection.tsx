import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';

const promises = [
  {
    number: '01',
    title: 'I will never repeat my mistake',
    body: "What I did was wrong. You trusted me with your privacy and I broke that. I know it hurt you. And I promise you — on everything — I will never repeat that mistake. Not that one. Not anything like it. You will never have to feel that way because of me again.",
  },
  {
    number: '02',
    title: 'I will always respect your boundaries',
    body: "Your boundaries are not obstacles to me. They are a map of what makes you feel safe. I will learn every single one and I will honour them — not because I have to, but because you matter more than any impulse.",
  },
  {
    number: '03',
    title: 'I will be honest with you, always',
    body: "Even when honesty is uncomfortable. Even when silence would be easier. I would rather face something hard with you than let something small quietly grow into something bigger. You deserve the truth from me. Always.",
  },
  {
    number: '04',
    title: 'I will never make you feel like you are too much',
    body: "You are not too emotional, too sensitive, too anything. You are exactly right. And any version of you — the happy one, the sad one, the tired one, the overthinking one — is a version I want to show up for.",
  },
  {
    number: '05',
    title: 'I will earn your trust, every single day',
    body: "Trust is not given once and kept forever. It is earned, again and again, in the small things. In keeping my word. In being consistent. In being someone you never have to second-guess. I am committed to that — not just today, always.",
  },
  {
    number: '06',
    title: 'I will never stop trying to make you smile',
    body: "Even on the days when I am struggling. Even on the days when things are hard between us. I will find a way to remind you that the world is still good, still beautiful — because you are in it.",
  },
  {
    number: '07',
    title: 'I will always choose you',
    body: "Not out of habit. Not out of obligation. But because every single time life gives me the choice, I look at everything and I still want it to be you. That is not going to change.",
  },
];

export default function PromisesSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [revealed, setRevealed] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const reveal = (i: number) => {
    if (!revealed.includes(i)) setRevealed((r) => [...r, i]);
    setActive(active === i ? null : i);
  };

  const accent = isLily ? 'rgba(255,160,200,0.85)' : 'rgba(255,182,193,0.75)';
  const cardBg = isLily
    ? 'linear-gradient(160deg, rgba(255,200,220,0.09) 0%, rgba(255,180,210,0.04) 100%)'
    : 'linear-gradient(160deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)';
  const cardBorder = isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.12)';

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      {/* Header */}
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}
      >
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700"
          style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.65)' : 'rgba(255,182,193,0.5)' }}>
          written in sincerity
        </p>
        <h2 className="transition-colors duration-700"
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Things I{' '}
          <span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>Promise You</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
        <p className="mt-5 transition-colors duration-700"
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.9rem, 2.2vw, 1.05rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(220,185,210,0.6)' : 'rgba(195,180,200,0.55)' }}>
          Tap each one to read it.
        </p>
      </motion.div>

      <div className="w-full max-w-2xl flex flex-col gap-4">
        {promises.map((p, i) => {
          const isOpen = active === i;
          const isRevealed = revealed.includes(i);
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16,1,0.3,1] }}
            >
              <motion.div
                onClick={() => reveal(i)}
                className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
                style={{
                  background: isOpen
                    ? isLily
                      ? 'linear-gradient(160deg, rgba(255,200,220,0.13) 0%, rgba(255,180,210,0.07) 100%)'
                      : 'linear-gradient(160deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.04) 100%)'
                    : cardBg,
                  border: isOpen
                    ? isLily ? '1px solid rgba(255,180,210,0.38)' : '1px solid rgba(255,182,193,0.25)'
                    : cardBorder,
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  boxShadow: isOpen
                    ? isLily ? '0 8px 40px rgba(255,130,180,0.14)' : '0 8px 40px rgba(0,0,0,0.2)'
                    : 'none',
                }}
                whileHover={{ scale: isOpen ? 1 : 1.01 }}
              >
                {/* Top row */}
                <div className="flex items-center gap-4 px-6 py-5">
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: '0.85rem', color: accent, opacity: 0.7, minWidth: '24px' }}>
                    {p.number}
                  </span>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: isLily ? 'rgba(255,220,235,0.93)' : 'rgba(235,215,230,0.9)', flex: 1, lineHeight: 1.5 }}>
                    {p.title}
                  </p>
                  {/* Chevron */}
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35 }}
                    style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.45 }}>
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path d="M3 6L8 11L13 6" stroke={isLily ? 'rgba(255,180,210,0.9)' : 'rgba(255,182,193,0.8)'} strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </motion.div>
                </div>

                {/* Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16,1,0.3,1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ paddingLeft: '4rem', paddingRight: '1.5rem', paddingBottom: '1.5rem' }}>
                        <div style={{ width: '40px', height: '1px', marginBottom: '1rem', background: isLily ? 'linear-gradient(90deg, rgba(255,160,200,0.45), transparent)' : 'linear-gradient(90deg, rgba(255,182,193,0.35), transparent)' }} />
                        <motion.p
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12, duration: 0.45 }}
                          style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(0.95rem, 2.3vw, 1.08rem)', color: isLily ? 'rgba(235,205,222,0.88)' : 'rgba(205,188,208,0.85)', lineHeight: 1.95 }}>
                          {p.body}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Unread indicator dot */}
              {!isRevealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-end mt-1.5 mr-1"
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', display: 'block', background: accent, opacity: 0.55 }} />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* All revealed message */}
      <AnimatePresence>
        {revealed.length === promises.length && (
          <motion.p
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(0.95rem, 2.4vw, 1.1rem)', color: isLily ? 'rgba(255,200,225,0.6)' : 'rgba(200,185,210,0.55)' }}>
            Every single one of these — I mean it, Urwa. 💜
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
