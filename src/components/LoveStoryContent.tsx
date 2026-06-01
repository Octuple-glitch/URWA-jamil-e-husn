import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import PromisesSection from './PromisesSection';
import HamidQuiz from './HamidQuiz';

export default function LoveStoryContent() {
  return (
    <main className="relative z-10">
      <UrwaIntroSection />
      <SectionDivider />
      <ReasonsSection />
      <SectionDivider />
      <CardsSection />
      <SectionDivider />
      <BucketListSection />
      <SectionDivider />
      <SongsSection />
      <SectionDivider />
      <TodaysPoemSection />
      <SectionDivider />
      <PromisesSection />
      <SectionDivider />
      <HamidQuiz />
      <SectionDivider />
      <OpenWhenSection />
      <SectionDivider />
      <LoveLettersSection />
      <SectionDivider />
      <EndingSection />
      <FinalFooter />
    </main>
  );
}

/* ==================== URWA INTRO SECTION ==================== */
const urwaLines = [
  "Hamid likes you. A lot.",
  'Everything about you.',
  'Your eyes.',
  'Your smile.',
  'Your kindness.',
  'The way you talk.',
  'The way you look at the world.',
  'The way you laugh.',
  'The way you exist.',
  'There is something about your presence that makes ordinary things feel beautiful.',
  'People compare beauty to the moon.',
  'But whenever I compare the moon to you...',
  'the moon loses.',
  'Every time.',
];

function UrwaIntroSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowHeader(true), 380);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (currentLine >= urwaLines.length) return;
    const line = urwaLines[currentLine];
    if (charIndex < line.length) {
      const t = setTimeout(() => {
        setDisplayedText(line.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 37);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => [...v, currentLine]);
        setDisplayedText('');
        setCharIndex(0);
        setCurrentLine((n) => n + 1);
      }, 820);
      return () => clearTimeout(t);
    }
  }, [currentLine, charIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <div className="relative w-full max-w-2xl">
        <AnimatePresence>
          {showHeader && (
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15 }}
              className="text-center mb-14"
            >
              <motion.p className="mb-2 transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,200,225,0.97)' : 'rgba(255,225,235,0.95)', letterSpacing: '0.06em', textShadow: isLily ? '0 0 50px rgba(255,150,200,0.4)' : '0 0 40px rgba(255,180,200,0.25)' }}>
                Urwa
              </motion.p>
              <motion.p className="transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.9rem', fontWeight: 300, letterSpacing: '0.35em', color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.55)' }}>
                JAMIL-E-HUSN
              </motion.p>
              <motion.div className="mx-auto mt-6 transition-colors duration-700" style={{ width: '80px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.55), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.5), transparent)' }} />
              <motion.p className="mt-5 transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(220,185,205,0.7)' : 'rgba(200,185,195,0.6)' }}>
                A letter written in code, poetry, and truth.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.75, duration: 0.75 }} className="text-center">
          {visibleLines.map((lineIdx) => (
            <motion.p key={lineIdx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48 }} className="transition-colors duration-700"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: lineIdx >= urwaLines.length - 3 ? 'clamp(1.1rem, 2.8vw, 1.4rem)' : 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: lineIdx === 0 ? 400 : 300, fontStyle: lineIdx === 0 || lineIdx >= urwaLines.length - 3 ? 'italic' : 'normal',
                color: lineIdx === 0 ? (isLily ? 'rgba(255,200,225,0.95)' : 'rgba(255,180,200,0.95)') : lineIdx >= urwaLines.length - 3 ? (isLily ? 'rgba(255,210,230,0.92)' : 'rgba(255,200,215,0.92)') : urwaLines[lineIdx].startsWith('Your') || urwaLines[lineIdx] === 'Everything about you.' ? (isLily ? 'rgba(240,210,225,0.88)' : 'rgba(225,195,210,0.88)') : (isLily ? 'rgba(215,190,210,0.8)' : 'rgba(200,185,200,0.8)'),
                lineHeight: urwaLines[lineIdx].startsWith('Your') ? 2.2 : 1.95, marginBottom: urwaLines[lineIdx].startsWith('Your') || urwaLines[lineIdx] === 'The way you exist.' ? '0.25rem' : '0.6rem' }}>
              {urwaLines[lineIdx]}
            </motion.p>
          ))}
          {currentLine < urwaLines.length && (
            <p className="transition-colors duration-700"
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: currentLine >= urwaLines.length - 3 ? 'clamp(1.1rem, 2.8vw, 1.4rem)' : 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: currentLine === 0 ? 400 : 300, fontStyle: currentLine === 0 || currentLine >= urwaLines.length - 3 ? 'italic' : 'normal',
                color: currentLine === 0 ? (isLily ? 'rgba(255,200,225,0.95)' : 'rgba(255,180,200,0.95)') : currentLine >= urwaLines.length - 3 ? (isLily ? 'rgba(255,210,230,0.92)' : 'rgba(255,200,215,0.92)') : urwaLines[currentLine].startsWith('Your') ? (isLily ? 'rgba(240,210,225,0.88)' : 'rgba(225,195,210,0.88)') : (isLily ? 'rgba(215,190,210,0.8)' : 'rgba(200,185,200,0.8)'),
                lineHeight: urwaLines[currentLine].startsWith('Your') ? 2.2 : 1.95, marginBottom: urwaLines[currentLine].startsWith('Your') ? '0.25rem' : '0.6rem' }}>
              {displayedText}
              <span style={{ display: 'inline-block', width: '2px', height: '1.1em', background: isLily ? 'rgba(255,180,210,0.8)' : 'rgba(255,182,193,0.75)', marginLeft: '1px', verticalAlign: 'text-bottom', animation: 'blink 0.6s step-end infinite' }} />
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ==================== REASONS SECTION — slide-up panel, no typewriter ==================== */
const allReasons = [
  "The grace with which you carry yourself",
  "Your kindness that touches everyone around you",
  "The way your smile can light up an entire room",
  "Your curiosity about the world",
  "How you make ordinary moments feel extraordinary",
  "The warmth in your eyes when you look at someone you care about",
  "Your laugh that sounds like everything good in life",
  "The way you listen when someone speaks",
  "Your strength in difficult times",
  "The gentleness in your touch",
  "How you notice small beautiful things others miss",
  "Your honesty that is never cruel",
  "The way you care for people without expecting anything back",
  "Your intelligence that shows in everything you say",
  "How you make silence feel comfortable, not awkward",
  "The way you defend the people you love",
  "Your resilience that inspires me",
  "How you find beauty in broken things",
  "The way your face changes when you are confused, it is adorable",
  "Your voice that I could listen to forever",
  "How you remember small details about people",
  "The way you try to hide your feelings but your eyes give you away",
  "Your ability to make others feel seen",
  "How you never give up on people you love",
  "The way you get excited about small things",
  "Your presence that makes everything calmer",
  "How you handle pain with such quiet dignity",
  "The way you think deeply before you speak",
  "Your courage to be vulnerable",
  "How you make me want to be a better person",
  "The way you look when you are lost in thought",
  "Your patience when others are learning",
  "How you never make people feel small",
  "The way your expressions change so expressively",
  "Your loyalty to the people who matter to you",
  "How you find the right words when others cannot",
  "The way you apologize when you are wrong",
  "Your determination to make things right",
  "How you carry your sadness without letting it dim others",
  "The way you close your eyes when something moves you",
  "Your ability to forgive, even when it is hard",
  "How you make everyone feel important",
  "The way you bite your lip when you are thinking",
  "Your hope that refuses to die",
  "How you bring light to dark places",
  "The way you speak about the things you love",
  "Your respect for everyone, regardless of who they are",
  "How you make me forget my worries",
  "The way you tilt your head when you are curious",
  "Your laugh lines that should never be hidden",
  "How you worry about others more than yourself",
  "The way you always see the best in people",
  "Your hands that I wish I could hold forever",
  "How you turn ordinary days into memories",
  "The way you pause before answering important questions",
  "Your ability to make others feel understood",
  "How you cry at beautiful things",
  "The way you fight for what you believe in",
  "Your silence that speaks volumes",
  "How you make me feel like I matter",
  "The way you brush hair from your face",
  "Your wisdom beyond your years",
  "How you never make others feel like they should apologize for feeling",
  "The way you look at the sky when you are overwhelmed",
  "Your gentleness even when you are upset",
  "How you make hard conversations easier",
  "The way you never pretend to be someone you are not",
  "Your ability to see silver linings",
  "How you remember what people love",
  "The way you smile when something surprises you",
  "Your determination to understand rather than judge",
  "How you make me want to protect you from everything",
  "The way you cover your mouth when you laugh",
  "Your belief that people can change",
  "How you never let others feel alone in their pain",
  "The way you look when you are solving a problem",
  "Your courage to say what needs to be said",
  "How you make every moment feel meaningful",
  "The way you always try to do the right thing",
  "Your ability to find poetry in ordinary moments",
  "How you never forget a kindness shown to you",
  "The way your face softens when you see something you love",
  "Your refusal to let cruelty make you cruel",
  "How you make others want to be kind too",
  "The way you look when you are concentrating",
  "Your belief in the goodness of people",
  "How you turn my bad days into better ones",
  "The way you always have time for someone who needs you",
  "Your ability to make the complex simple",
  "How you never let fear stop you from loving",
  "The way you hold onto hope",
  "Your patience with those who struggle",
  "How you make strangers feel like friends",
  "The way you look when the wind touches your face",
  "Your ability to heal without realizing it",
  "How you never let success change who you are",
  "The way you listen to understand, not to respond",
  "Your belief that everyone has a story worth hearing",
  "How you make broken things feel whole again",
  "The way you look at the world like it is full of wonder",
  "Your ability to stay calm in chaos",
  "How you make people feel safe just by being near you",
  "The way you smile when you are trying not to cry",
  "Your heart that is bigger than you know",
  "How you walk through the world like you belong",
  "The way you apologize even when you do not have to",
  "Your ability to see the person, not the problem",
  "How you make life feel less lonely",
  "The way you breathe when something touches you deeply",
  "Your strength wrapped in softness",
  "How you turned everything I thought I knew about love into something real",
  "The way you exist that makes me believe in beautiful things again",
];

function ReasonsSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';

  const shuffledReasons = useMemo(() => {
    const arr = [...allReasons];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);

  const [index, setIndex] = useState(() => Math.floor(Math.random() * shuffledReasons.length));
  const [showPanel, setShowPanel] = useState(false);

  const openNote = () => setShowPanel(true);
  const closeNote = () => setShowPanel(false);
  const goNext = () => { setIndex((i) => (i + 1) % shuffledReasons.length); setShowPanel(false); setTimeout(() => setShowPanel(true), 200); };
  const goPrev = () => { setIndex((i) => (i - 1 + shuffledReasons.length) % shuffledReasons.length); setShowPanel(false); setTimeout(() => setShowPanel(true), 200); };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>From the heart</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Things I Like{' '}<span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>About You</span>
        </h2>
        <div className="mx-auto mt-4 transition-colors duration-700" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
      </motion.div>

      <p className="text-xs tracking-widest mb-6 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', color: isLily ? 'rgba(255,180,210,0.45)' : 'rgba(255,182,193,0.4)' }}>
        {index + 1} of {shuffledReasons.length} reasons
      </p>

      {/* Folded note */}
      <div className="relative w-full max-w-md" style={{ height: '240px' }}>
        <AnimatePresence mode="wait">
          {!showPanel ? (
            <motion.div
              key="folded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, y: -20 }}
              transition={{ duration: 0.4 }}
              onClick={openNote}
              className="absolute inset-0 cursor-pointer"
            >
              <motion.div
                className="absolute inset-0 rounded-xl overflow-hidden"
                whileHover={{ scale: 1.02, y: -3 }}
                style={{
                  background: isLily ? 'linear-gradient(155deg, rgba(255,200,220,0.1) 0%, rgba(255,180,210,0.05) 100%)' : 'linear-gradient(155deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.025) 100%)',
                  border: isLily ? '1px solid rgba(255,180,210,0.25)' : '1px solid rgba(255,182,193,0.14)',
                  boxShadow: isLily ? '0 8px 35px rgba(255,150,190,0.12), 0 0 60px rgba(255,120,170,0.06)' : '0 8px 35px rgba(255,100,140,0.07)',
                }}
              >
                <div className="absolute inset-x-0 top-1/4" style={{ height: '1px', background: isLily ? 'rgba(255,180,210,0.12)' : 'rgba(255,182,193,0.06)' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
                    <span style={{ fontSize: '3.5rem', color: isLily ? 'rgba(255,160,200,0.3)' : 'rgba(255,182,193,0.22)', fontFamily: 'Georgia, serif' }}>&#9829;</span>
                  </motion.div>
                </div>
                <p className="absolute bottom-5 inset-x-0 text-center" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.7rem', letterSpacing: '0.12em', color: isLily ? 'rgba(255,180,210,0.4)' : 'rgba(255,182,193,0.35)' }}>Touch to open</p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
              className="absolute inset-0"
            >
              <div className="relative rounded-xl h-full overflow-hidden"
                style={{
                  background: isLily ? 'linear-gradient(170deg, rgba(255,200,220,0.09) 0%, rgba(255,180,210,0.05) 100%)' : 'linear-gradient(170deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.025) 100%)',
                  border: isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.12)',
                  boxShadow: isLily ? '0 12px 50px rgba(255,150,190,0.15)' : '0 12px 50px rgba(255,100,140,0.1)',
                }}>
                {/* Close button — always visible */}
                <button onClick={closeNote} className="absolute top-3 right-3 z-10 flex items-center justify-center w-7 h-7 rounded-full transition-all"
                  style={{ background: isLily ? 'rgba(255,180,210,0.15)' : 'rgba(255,182,193,0.1)', border: isLily ? '1px solid rgba(255,180,210,0.3)' : '1px solid rgba(255,182,193,0.2)', color: isLily ? 'rgba(255,200,225,0.8)' : 'rgba(255,182,193,0.7)', cursor: 'pointer', fontSize: '14px', lineHeight: 1 }}>
                  ×
                </button>
                <div className="p-8 md:p-10 text-center">
                  <div className="text-5xl leading-none mb-5" style={{ fontFamily: 'Georgia, serif', color: isLily ? 'rgba(255,180,210,0.3)' : 'rgba(255,182,193,0.25)' }}>"</div>
                  <p className="transition-colors duration-700"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.1rem, 3vw, 1.45rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(255,215,235,0.95)' : 'rgba(235,215,225,0.94)', lineHeight: 1.85, minHeight: '80px' }}>
                    {shuffledReasons[index]}
                  </p>
                  <div className="text-5xl leading-none mt-5" style={{ fontFamily: 'Georgia, serif', color: isLily ? 'rgba(255,180,210,0.3)' : 'rgba(255,182,193,0.25)', textAlign: 'right' }}>"</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-7 mt-8">
        <motion.button onClick={goPrev} className="flex items-center gap-2 transition-colors duration-700"
          style={{ color: isLily ? 'rgba(255,180,210,0.5)' : 'rgba(255,182,193,0.5)', fontFamily: 'Lato, sans-serif', fontWeight: 300, letterSpacing: '0.12em', fontSize: '0.72rem' }}
          whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }}>
          <PrevArrowSVG /> PREV
        </motion.button>
        <motion.button onClick={goNext} className="flex items-center gap-2 transition-colors duration-700"
          style={{ color: isLily ? 'rgba(255,180,210,0.5)' : 'rgba(255,182,193,0.5)', fontFamily: 'Lato, sans-serif', fontWeight: 300, letterSpacing: '0.12em', fontSize: '0.72rem' }}
          whileHover={{ x: 5 }} whileTap={{ scale: 0.95 }}>
          NEXT <NextArrowSVG />
        </motion.button>
      </div>
    </section>
  );
}

function PrevArrowSVG() { return <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>; }
function NextArrowSVG() { return <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>; }

/* ==================== CARDS SECTION ==================== */
const cardsData = [
  { category: 'Grace', front: 'Your Grace', back: 'The way you carry yourself — with quiet dignity and unspoken elegance — is something I have never seen in anyone else.' },
  { category: 'Warmth', front: 'Your Warmth', back: 'Even without trying, you make every room warmer. People feel safe around you. That is a gift most never develop.' },
  { category: 'Strength', front: 'Your Strength', back: 'You have survived things that would have broken others. And you emerged — not hardened, but wiser and still soft. That is rare courage.' },
  { category: 'Mind', front: 'Your Mind', back: 'The way you think — thoughtfully, carefully, deeply — is endlessly fascinating. You see layers in things others skim past.' },
  { category: 'Heart', front: 'Your Heart', back: 'Despite everything, you still choose kindness. That is not weakness — that is the most powerful thing a person can do.' },
  { category: 'Soul', front: 'Your Soul', back: 'There is a quality to you — something calm and luminous — that feels like peace. Being near you feels like finally exhaling.' },
];

function CardsSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>Devoted pages</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Things I Like <span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>About You</span>
        </h2>
        <div className="mx-auto mt-4 transition-colors duration-700" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
      </motion.div>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.75rem', color: isLily ? 'rgba(255,180,210,0.5)' : 'rgba(255,182,193,0.45)', letterSpacing: '0.18em' }}>
        Touch a card to reveal...
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-4xl">
        {cardsData.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75, delay: i * 0.08, ease: [0.16,1,0.3,1] }}>
            <RevealCard
              card={card}
              isLily={isLily}
              isOpen={activeCard === i}
              onToggle={() => setActiveCard(activeCard === i ? null : i)}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function RevealCard({ card, isLily, isOpen, onToggle }: { card: typeof cardsData[0]; isLily: boolean; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      className="relative rounded-xl overflow-hidden cursor-pointer"
      style={{
        background: isLily
          ? 'linear-gradient(150deg, rgba(255,200,220,0.09) 0%, rgba(255,180,210,0.04) 100%)'
          : 'linear-gradient(150deg, rgba(255,255,255,0.048) 0%, rgba(255,255,255,0.02) 100%)',
        border: isLily ? '1px solid rgba(255,180,210,0.2)' : '1px solid rgba(255,182,193,0.12)',
        boxShadow: isOpen
          ? (isLily ? '0 12px 50px rgba(255,150,190,0.18)' : '0 12px 50px rgba(255,100,140,0.12)')
          : (isLily ? '0 8px 30px rgba(255,150,190,0.08)' : '0 8px 32px rgba(255,100,140,0.05)'),
      }}
      whileHover={{ y: -4 }}
      onClick={onToggle}
    >
      {/* Header — always visible */}
      <div className="flex flex-col items-center justify-center py-7 px-5 relative">
        <div className="absolute inset-x-0 top-0 h-16" style={{ background: isLily ? 'linear-gradient(to bottom, rgba(255,180,210,0.07), transparent)' : 'linear-gradient(to bottom, rgba(255,130,160,0.04), transparent)' }} />
        <p className="tracking-widest text-xs uppercase mb-3 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>{card.category}</p>
        <h3 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,215,235,0.97)' : 'rgba(255,230,240,0.95)' }}>{card.front}</h3>

        {/* Animated chevron */}
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35 }} style={{ marginTop: '10px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ color: isLily ? 'rgba(255,180,210,0.5)' : 'rgba(255,182,193,0.45)' }}>
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>

      {/* Sliding reveal panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16,1,0.3,1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                margin: '0 16px 16px',
                padding: '16px',
                borderRadius: '10px',
                background: isLily
                  ? 'linear-gradient(155deg, rgba(255,200,220,0.1) 0%, rgba(255,180,210,0.05) 100%)'
                  : 'linear-gradient(155deg, rgba(255,100,140,0.06) 0%, rgba(180,50,90,0.03) 100%)',
                border: isLily ? '1px solid rgba(255,180,210,0.18)' : '1px solid rgba(255,182,193,0.12)',
              }}
            >
              <div style={{ width: '40px', height: '1px', margin: '0 auto 14px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.5), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.4), transparent)' }} />
              <p className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.85rem, 2vw, 1rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(255,215,235,0.92)' : 'rgba(235,215,225,0.88)', lineHeight: 1.8, textAlign: 'center' }}>{card.back}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ==================== BUCKET LIST ==================== */
const dreamMemories = [
  'Drink chai together while the world goes quiet around us',
  'Walk through a garden full of lilies at golden hour',
  'Read poetry together and try not to cry',
  'Watch the stars and name the constellations wrong on purpose',
  'Create a shared playlist that becomes our soundtrack',
  'Watch a sunrise and stay silent just to feel it',
  'Write old-fashioned letters and hide them for each other to find',
  'Try every boba flavour until we find the one',
  'Watch a film together and talk about it for hours after',
  'Sit in a field of flowers and forget what time means',
  'Eat ice cream on a random evening because why not',
  'Take long evening walks with no destination',
  'Exchange our favourite books with notes in the margins',
  'Watch the rain from a window and feel cozy',
  'Cook together and make a mess we will laugh about',
  'Visit a bookstore and get lost in the aisles',
  'Have breakfast at midnight just because we can',
  'Send each other songs that feel too specific to explain',
  'Take too many pictures of moments we will never forget',
  'Stay up talking until the birds remind us it is morning',
];

function BucketListSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>Future memories</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Things I Would Love To Do{' '}<span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>With You, URWA</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl">
        {dreamMemories.map((memory, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 25, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.04, ease: [0.16,1,0.3,1] }} whileHover={{ y: -4, scale: 1.02 }}
            className="rounded-xl p-4 overflow-hidden transition-colors duration-700"
            style={{ background: isLily ? 'linear-gradient(145deg, rgba(255,200,220,0.07) 0%, rgba(255,180,210,0.03) 100%)' : 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.14)' : '1px solid rgba(255,182,193,0.08)', boxShadow: isLily ? '0 4px 20px rgba(255,140,180,0.05)' : '0 4px 20px rgba(255,100,140,0.04)' }}>
            <div className="flex items-start gap-3.5">
              <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm"
                style={{ background: isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.22), rgba(255,150,190,0.12))' : 'linear-gradient(135deg, rgba(255,130,160,0.15), rgba(200,80,120,0.1))', color: isLily ? 'rgba(255,200,225,0.7)' : 'rgba(255,182,193,0.6)', fontFamily: 'Georgia, serif' }}>
                {i + 1}
              </div>
              <p className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.88rem, 2vw, 1.05rem)', fontWeight: 300, color: isLily ? 'rgba(235,205,220,0.9)' : 'rgba(210,195,210,0.85)', lineHeight: 1.65 }}>{memory}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ==================== SONGS SECTION — Hindi songs added + Spotify link ==================== */
type Song = { title: string; artist: string; reason: string; spotifyQuery: string };

const defaultSongs: Song[] = [
  { title: "Tumhe Mere Mandir", artist: "Lata Mangeshkar", reason: "Because you are the prayer I never knew I was saying — the name I call before every beginning.", spotifyQuery: "Tumhe Mere Mandir Lata Mangeshkar" },
  { title: "Pehla Nasha", artist: "Udit Narayan & Sadhana Sargam", reason: "Because this is the feeling — that first dizzy, beautiful rush — and that is exactly how you make me feel.", spotifyQuery: "Pehla Nasha Jo Jeeta Wohi Sikandar" },
  { title: "Tujhe Dekha Toh", artist: "Kumar Sanu & Lata Mangeshkar", reason: "Because the moment I saw you, something in me went quiet and finally felt at home.", spotifyQuery: "Tujhe Dekha Toh Yeh Jaana Sanam DDLJ" },
  { title: "Kuch Kuch Hota Hai", artist: "Udit Narayan & Kavita Krishnamurthy", reason: "Because yes — something happens. Something I cannot name. Something I only feel around you.", spotifyQuery: "Kuch Kuch Hota Hai title song" },
  { title: "Dil Hai Ke Manta Nahin", artist: "Kumar Sanu & Anuradha Paudwal", reason: "Because my heart does not listen either. It just keeps finding its way back to you.", spotifyQuery: "Dil Hai Ke Manta Nahin Kumar Sanu" },
];

function SongsSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [songs, setSongs] = useState<Song[]>(defaultSongs);
  const [openSong, setOpenSong] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newReason, setNewReason] = useState('');

  const openSpotify = (query: string) => {
    window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank');
  };

  const handleAddSong = () => {
    if (!newTitle.trim()) return;
    const song: Song = {
      title: newTitle.trim(),
      artist: newArtist.trim() || 'Unknown Artist',
      reason: newReason.trim() || 'This song reminds me of you.',
      spotifyQuery: `${newTitle.trim()} ${newArtist.trim()}`,
    };
    setSongs((prev) => [...prev, song]);
    setNewTitle(''); setNewArtist(''); setNewReason('');
    setShowAddModal(false);
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: isLily ? '1px solid rgba(255,180,210,0.3)' : '1px solid rgba(255,182,193,0.2)',
    background: isLily ? 'rgba(255,200,220,0.06)' : 'rgba(255,255,255,0.04)',
    color: isLily ? 'rgba(255,220,235,0.9)' : 'rgba(220,205,220,0.9)',
    fontFamily: 'Cormorant Garamond, serif',
    fontSize: '1rem',
    outline: 'none',
  } as React.CSSProperties;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>Melodies for you</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Songs That Remind Me{' '}<span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>Of You</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
        <p className="mt-4 transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.72rem', color: isLily ? 'rgba(255,180,210,0.45)' : 'rgba(255,182,193,0.4)', letterSpacing: '0.12em' }}>
          Click a song to see why — tap the Spotify button to listen
        </p>
      </motion.div>

      <div className="w-full max-w-3xl space-y-3.5">
        {songs.map((song, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: Math.min(i * 0.06, 0.55), ease: [0.16,1,0.3,1] }}>
            <motion.div
              className="rounded-xl overflow-hidden cursor-pointer transition-colors duration-500"
              style={{
                background: openSong === i ? (isLily ? 'linear-gradient(155deg, rgba(255,200,220,0.12) 0%, rgba(255,180,210,0.06) 100%)' : 'linear-gradient(155deg, rgba(255,100,140,0.08) 0%, rgba(200,60,100,0.05) 100%)') : (isLily ? 'linear-gradient(155deg, rgba(255,200,220,0.06) 0%, rgba(255,180,210,0.03) 100%)' : 'linear-gradient(155deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.018) 100%)'),
                border: isLily ? '1px solid rgba(255,180,210,0.14)' : '1px solid rgba(255,182,193,0.08)',
                boxShadow: openSong === i ? (isLily ? '0 0 45px rgba(255,150,190,0.12)' : '0 0 50px rgba(255,100,140,0.1)') : '0 4px 18px rgba(0,0,0,0.08)',
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-5 flex items-center gap-5" onClick={() => setOpenSong(openSong === i ? null : i)}>
                <div className="flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center transition-colors duration-700"
                  style={{
                    background: openSong === i ? (isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.35), rgba(255,150,190,0.2))' : 'linear-gradient(135deg, rgba(255,130,160,0.3), rgba(200,80,120,0.2))') : (isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.12), rgba(255,150,190,0.06))' : 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))'),
                    boxShadow: openSong === i ? (isLily ? '0 0 18px rgba(255,160,200,0.3)' : '0 0 20px rgba(255,130,160,0.3)') : 'none',
                  }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ color: isLily ? 'rgba(255,200,225,0.85)' : 'rgba(255,182,193,0.8)' }}>
                    <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="flex-grow">
                  <h3 className="gradient-text" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontWeight: 400, letterSpacing: '0.02em' }}>{song.title}</h3>
                  <p className="transition-colors duration-700" style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.75rem', fontWeight: 300, color: isLily ? 'rgba(220,185,210,0.6)' : 'rgba(200,185,205,0.55)', letterSpacing: '0.05em' }}>{song.artist}</p>
                </div>
                <motion.div animate={{ rotate: openSong === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ color: isLily ? 'rgba(255,180,210,0.5)' : 'rgba(255,182,193,0.5)' }}>
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </motion.div>
              </div>

              <AnimatePresence>
                {openSong === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }} className="overflow-hidden">
                    <div className="px-5 pb-5">
                      <div style={{ width: '100%', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.2), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.15), transparent)', marginBottom: '14px' }} />
                      <p className="transition-colors duration-700 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', fontStyle: 'italic', color: isLily ? 'rgba(235,205,225,0.9)' : 'rgba(220,200,215,0.85)', lineHeight: 1.8 }}>
                        {song.reason}
                      </p>
                      <button
                        onClick={(e) => { e.stopPropagation(); openSpotify(song.spotifyQuery); }}
                        className="flex items-center gap-2 px-4 py-2 rounded-full transition-all"
                        style={{ background: '#1DB954', border: 'none', cursor: 'pointer', fontFamily: 'Lato, sans-serif', fontWeight: 400, fontSize: '0.72rem', letterSpacing: '0.08em', color: '#000' }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.622.622 0 01-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.622.622 0 11-.277-1.215c3.809-.87 7.077-.496 9.712 1.115a.622.622 0 01.207.857zm1.223-2.722a.78.78 0 01-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.781.781 0 01-.973-.519.781.781 0 01.519-.972c3.632-1.102 8.147-.568 11.234 1.328a.78.78 0 01.257 1.072zm.105-2.835C14.692 8.95 9.375 8.775 6.297 9.71a.935.935 0 11-.543-1.79c3.532-1.072 9.404-.865 13.115 1.338a.935.935 0 01-.955 1.609z"/></svg>
                        Listen on Spotify
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}

        {/* Add Song button */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <motion.button
            onClick={() => setShowAddModal(true)}
            className="w-full rounded-xl p-4 flex items-center justify-center gap-3 transition-all"
            style={{
              background: 'transparent',
              border: isLily ? '1px dashed rgba(255,180,210,0.3)' : '1px dashed rgba(255,182,193,0.2)',
              cursor: 'pointer',
              color: isLily ? 'rgba(255,180,210,0.55)' : 'rgba(255,182,193,0.45)',
            }}
            whileHover={{ scale: 1.01, borderColor: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.45)' }}
            whileTap={{ scale: 0.98 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v8M8 12h8" />
            </svg>
            <span style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.78rem', letterSpacing: '0.18em' }}>ADD A SONG</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Add Song Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: isLily ? 'rgba(30,10,25,0.88)' : 'rgba(8,6,14,0.94)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              className="w-full max-w-md relative"
              initial={{ scale: 0.88, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl overflow-hidden" style={{ background: isLily ? 'linear-gradient(175deg, rgba(255,200,220,0.08) 0%, rgba(255,180,210,0.04) 100%)' : 'linear-gradient(175deg, rgba(255,210,225,0.045) 0%, rgba(255,250,252,0.02) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.18)', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="gradient-text" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 400 }}>Add a Song</h3>
                    <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)', fontSize: '22px', lineHeight: 1 }}>×</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', color: isLily ? 'rgba(255,180,210,0.55)' : 'rgba(255,182,193,0.45)', display: 'block', marginBottom: '6px' }}>SONG TITLE *</label>
                      <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. Ajeeb Dastan Hai Yeh" style={inputStyle} />
                    </div>
                    <div>
                      <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', color: isLily ? 'rgba(255,180,210,0.55)' : 'rgba(255,182,193,0.45)', display: 'block', marginBottom: '6px' }}>ARTIST</label>
                      <input value={newArtist} onChange={(e) => setNewArtist(e.target.value)} placeholder="e.g. Lata Mangeshkar" style={inputStyle} />
                    </div>
                    <div>
                      <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', color: isLily ? 'rgba(255,180,210,0.55)' : 'rgba(255,182,193,0.45)', display: 'block', marginBottom: '6px' }}>WHY THIS SONG?</label>
                      <textarea value={newReason} onChange={(e) => setNewReason(e.target.value)} placeholder="Because..." rows={3} style={{ ...inputStyle, resize: 'none' }} />
                    </div>
                    <motion.button
                      onClick={handleAddSong}
                      disabled={!newTitle.trim()}
                      className="w-full py-3 rounded-xl transition-all"
                      style={{ background: isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.3), rgba(255,150,190,0.18))' : 'linear-gradient(135deg, rgba(255,130,160,0.25), rgba(180,60,100,0.18))', border: isLily ? '1px solid rgba(255,180,210,0.4)' : '1px solid rgba(255,182,193,0.3)', color: isLily ? 'rgba(255,220,235,0.95)' : 'rgba(255,210,225,0.9)', fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.8rem', letterSpacing: '0.18em', cursor: 'pointer', opacity: newTitle.trim() ? 1 : 0.4 }}
                      whileHover={newTitle.trim() ? { scale: 1.02 } : {}}
                      whileTap={newTitle.trim() ? { scale: 0.98 } : {}}
                    >
                      ADD SONG
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==================== TODAY'S POEM SECTION ==================== */
const poemCollection = [
  { arabic: 'أحبكِ.. ليس حباً عادياً\nبل حباً أشبه بالمعجزة\nحباً يُحيي الموتى في أوراق الشجر', english: "I love you.. not ordinary love\nBut love like a miracle\nLove that brings the dead to life in tree leaves", author: 'Ahmed Matar' },
  { arabic: 'عيونكِ يا عمري\nتحكي قصص ما انكتبت\nوفي بريقها أرى\nأجمل ما في هالدنيا', english: "Your eyes, my life, tell stories never written\nAnd in their glimmer I see\nThe most beautiful things in this world", author: 'Nizar Qabbani' },
  { arabic: 'أنتِ القمر في ليالي العمر\nوأنتِ النور في دربي\nوأنتِ الأمل في قلبي', english: "You are the moon in the nights of a lifetime\nAnd you are the light in my path\nAnd you are the hope in my heart", author: 'Classic Arabic Poetry' },
  { english: "I carry your heart with me\n(I carry it in my heart)\nI am never without it\nAnywhere I go, you go, my dear", author: "E.E. Cummings" },
  { english: "How do I love thee? Let me count the ways\nI love thee to the depth and breadth and height\nMy soul can reach, when feeling out of sight\nFor the ends of being and ideal grace", author: "Elizabeth Barrett Browning" },
  { english: "She walks in beauty, like the night\nOf cloudless climes and starry skies;\nAnd all that's best of dark and bright\nMeet in her aspect and her eyes", author: "Lord Byron" },
];

function TodaysPoemSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [selectedPoem] = useState(() => Math.floor(Math.random() * poemCollection.length));
  const poem = poemCollection[selectedPoem];
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }}>Words for today</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Today's{' '}<span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>Poem</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} whileHover={{ y: -6 }} className="w-full max-w-xl">
        <div className="rounded-2xl overflow-hidden relative transition-colors duration-700"
          style={{ background: isLily ? 'linear-gradient(165deg, rgba(255,200,220,0.08) 0%, rgba(255,180,210,0.04) 100%)' : 'linear-gradient(165deg, rgba(255,240,245,0.055) 0%, rgba(255,250,252,0.025) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.2)' : '1px solid rgba(255,182,193,0.14)', boxShadow: isLily ? '0 12px 60px rgba(255,150,190,0.12)' : '0 12px 60px rgba(255,100,140,0.1)' }}>
          <div className="flex justify-center pt-8 pb-4">
            <svg width="60" height="20" viewBox="0 0 60 20" style={{ opacity: 0.35 }}>
              <path d="M0 10 Q15 0 30 10 Q45 20 60 10" stroke={isLily ? 'rgba(255,180,210,0.8)' : 'rgba(255,182,193,0.7)'} fill="none" strokeWidth="1" />
            </svg>
          </div>
          <div className="px-8 md:px-12 pb-10">
            {poem.arabic && (
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.8 }} className="text-center mb-8">
                {poem.arabic.split('\n').map((line, i) => (
                  <p key={i} className="transition-colors duration-700" style={{ fontFamily: 'Amiri, serif', fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', fontWeight: 400, color: isLily ? 'rgba(255,215,235,0.92)' : 'rgba(255,220,230,0.92)', lineHeight: 2.2, direction: 'rtl' }}>{line}</p>
                ))}
              </motion.div>
            )}
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.8 }} className="mx-auto mb-8" style={{ width: '80px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.55), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.5), transparent)' }} />
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.8, duration: 0.8 }} className="text-center">
              {poem.english.split('\n').map((line, i) => (
                <p key={i} className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1rem, 2.8vw, 1.35rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(240,215,230,0.9)' : 'rgba(225,200,215,0.88)', lineHeight: 2 }}>{line}</p>
              ))}
              <p className="mt-5" style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.8rem', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.55)', letterSpacing: '0.1em' }}>— {poem.author}</p>
            </motion.div>
          </div>
          <div className="flex justify-center pb-8">
            <svg width="60" height="20" viewBox="0 0 60 20" style={{ opacity: 0.35 }}>
              <path d="M0 10 Q15 20 30 10 Q45 0 60 10" stroke={isLily ? 'rgba(255,180,210,0.8)' : 'rgba(255,182,193,0.7)'} fill="none" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ==================== OPEN WHEN SECTION — close anytime, cards visible in lily mode ==================== */
const openWhenLetters = [
  { emoji: '😢', title: "you're sad", message: "Dearest Urwa,\n\nI wish I could take your sadness and carry it for you. But since I cannot, let me just say this: your tears matter. Every one of them.\n\nYou are not weak for feeling this deeply. You are not broken for hurting. You are simply someone whose heart has not learned to shut itself off — and that is the most beautiful thing about you.\n\nPlease be gentle with yourself today. Let yourself feel. Let yourself rest.\n\nAnd when you are ready, remember: the same sky that holds your tears also holds your stars.\n\nWith all my heart,\nHamid" },
  { emoji: '🌙', title: 'you miss me', message: "My beloved Urwa,\n\nI miss you too. More than words can say, more than distance should allow.\n\nBut here is something I want you to know: every moment we are apart, I am carrying you with me. In every song I hear, in every sunset I watch, in every quiet moment — you are there.\n\nMissing someone is just love with nowhere to go. So let this letter be where your love can rest.\n\nI am thinking of you. I am here. And I am counting every moment until we are together again.\n\nForever yours,\nHamid" },
  { emoji: '⚡', title: 'you need motivation', message: "My fierce Urwa,\n\nI know it feels heavy right now. I know the mountain looks impossible from here. But here is the truth you keep forgetting: you have climbed mountains before.\n\nEvery impossible thing you have faced, you have conquered. Every fear that tried to stop you, you have walked through.\n\nYou do not need to be extraordinary today. You only need to be yourself — and that is already enough.\n\nTake one step. Just one. Even if it is tiny. Even if it is imperfect. And I will be cheering for you with every breath.\n\nBelieve in yourself as much as I believe in you.\n\nHamid" },
  { emoji: '🫂', title: 'you feel lonely', message: "My dearest heart,\n\nI know the feeling. That hollow ache in your chest that no one else can see. But please hear me when I say this: you are never truly alone.\n\nEvery part of me is with you. Every letter I write, every word I speak, every thought I have — they all lead back to you.\n\nLoneliness is just your heart asking for connection. So let this letter be my hand reaching through the distance to hold yours.\n\nYou are loved. You are treasured. You are held, even when you cannot feel it.\n\nWith endless tenderness,\nHamid" },
  { emoji: '🌸', title: "you're happy", message: "My beautiful, joyful Urwa,\n\nI am so, so glad you are happy right now.\n\nDo you know what I love most about your happiness? It is not the big moments. It is the way your eyes light up when you see something beautiful. The way you laugh when something unexpected delights you. The way your whole being glows when your heart feels light.\n\nCherish this feeling. Let it fill every part of you. Let it remind you that you deserve this — every single beautiful moment.\n\nI am smiling with you, even from here.\n\nWith joy,\nHamid" },
  { emoji: '😤', title: "you're mad at me", message: "My dear Urwa,\n\nI know I messed up. And I am sorry.\n\nNot just for whatever I did wrong — but for the hurt it caused you. Your anger is valid. Your feelings matter. And I never want to be the reason for your pain.\n\nI cannot promise to never make mistakes. I am human, and humans are imperfect. But I can promise this: I will always try to do better. I will always listen. I will always care about what you feel.\n\nTake all the time you need. And know that when you are ready, I will be here — ready to make things right.\n\nWith humility and love,\nHamid" },
];

function OpenWhenSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [openLetter, setOpenLetter] = useState<number | null>(null);

  const openEnvelope = (i: number) => { setOpenLetter(i); };
  const closeEnvelope = () => setOpenLetter(null);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.65)' : 'rgba(255,182,193,0.5)' }}>Letters for moments</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>Open When...</h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
        <p className="mt-5" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.8rem', color: isLily ? 'rgba(230,195,215,0.65)' : 'rgba(200,185,205,0.5)', letterSpacing: '0.08em' }}>
          Letters for specific moments. Each one contains words just for that feeling.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 w-full max-w-3xl">
        {openWhenLetters.map((letter, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -8, scale: 1.03 }}
            onClick={() => openEnvelope(i)}
            className="rounded-xl p-5 cursor-pointer text-center relative overflow-hidden transition-colors duration-700"
            style={{
              background: isLily ? 'linear-gradient(155deg, rgba(255,200,220,0.12) 0%, rgba(255,180,210,0.06) 100%)' : 'linear-gradient(155deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.018) 100%)',
              border: isLily ? '1px solid rgba(255,180,210,0.28)' : '1px solid rgba(255,182,193,0.1)',
              boxShadow: isLily ? '0 6px 24px rgba(255,150,190,0.12)' : '0 6px 24px rgba(0,0,0,0.12)',
            }}
          >
            <p style={{ fontSize: '2.2rem', marginBottom: '8px' }}>{letter.emoji}</p>
            <p className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.95rem', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,215,235,0.92)' : 'rgba(210,195,210,0.8)' }}>
              you {letter.title}
            </p>
            <div className="absolute top-2 left-1/2 -translate-x-1/2" style={{ width: '20px', height: '10px', borderBottom: `1px solid ${isLily ? 'rgba(255,180,210,0.4)' : 'rgba(255,182,193,0.25)'}`, borderLeft: `1px solid ${isLily ? 'rgba(255,180,210,0.4)' : 'rgba(255,182,193,0.25)'}`, borderRight: `1px solid ${isLily ? 'rgba(255,180,210,0.4)' : 'rgba(255,182,193,0.25)'}`, borderRadius: '0 0 50% 50%' }} />
          </motion.div>
        ))}
      </div>

      {/* Letter overlay — close button ALWAYS visible */}
      <AnimatePresence>
        {openLetter !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ background: isLily ? 'rgba(30,10,25,0.88)' : 'rgba(8,6,14,0.94)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="w-full max-w-lg relative" initial={{ scale: 0.88, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.55, ease: [0.16,1,0.3,1] }}>
              {/* Always-visible close button at top right */}
              <button
                onClick={closeEnvelope}
                className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all"
                style={{ background: isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.35), rgba(255,150,190,0.22))' : 'linear-gradient(135deg, rgba(255,130,160,0.25), rgba(180,60,100,0.18))', border: isLily ? '1px solid rgba(255,180,210,0.5)' : '1px solid rgba(255,182,193,0.35)', color: isLily ? 'rgba(255,220,235,0.95)' : 'rgba(255,210,225,0.9)', cursor: 'pointer', fontSize: '18px', fontWeight: 300, lineHeight: 1 }}
              >
                ×
              </button>

              <div className="rounded-2xl overflow-hidden transition-colors duration-700"
                style={{ background: isLily ? 'linear-gradient(175deg, rgba(255,200,220,0.07) 0%, rgba(255,180,210,0.03) 100%)' : 'linear-gradient(175deg, rgba(255,210,225,0.045) 0%, rgba(255,250,252,0.02) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.18)', boxShadow: isLily ? '0 0 80px rgba(255,150,190,0.15), 0 20px 60px rgba(0,0,0,0.3)' : '0 0 80px rgba(255,100,140,0.12), 0 20px 60px rgba(0,0,0,0.3)' }}>
                <div className="p-8 md:p-10 pt-12 max-h-[80vh] overflow-y-auto">
                  <div className="text-center mb-6">
                    <p style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{openWhenLetters[openLetter].emoji}</p>
                    <p className="gradient-text" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 400 }}>
                      when you {openWhenLetters[openLetter].title}
                    </p>
                    <div className="mx-auto mt-3" style={{ width: '50px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.5), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.4), transparent)' }} />
                  </div>
                  <div className="transition-colors duration-700"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.9rem, 2.3vw, 1.05rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(245,220,235,0.92)' : 'rgba(210,195,215,0.9)', lineHeight: 2.1, whiteSpace: 'pre-line' }}>
                    {openWhenLetters[openLetter].message}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==================== LOVE LETTERS SECTION — close anytime ==================== */
const loveLetters = [
  { title: 'Her Beauty', content: "Urwa,\n\nBeauty is not just in how someone looks. It is in how they breathe. How they move through a room. How they make everyone around them feel seen.\n\nYou have a beauty that goes deeper than your reflection. It is in the grace of your movements, the warmth of your presence, the light that seems to follow you everywhere.\n\nWhen I think of beauty, I think of you — not because you are merely beautiful, but because you make beauty feel like something real and touchable.\n\nYou are not just beautiful to look at. You are beautiful to know.\n\n— Hamid" },
  { title: 'Her Eyes', content: "Urwa,\n\nThey say eyes are windows to the soul. And every time I look into yours, I understand why.\n\nYour eyes hold whole universes that I want to spend a lifetime exploring. They hold laughter and tears and wisdom and wonder and kindness and strength.\n\nWhen you are happy, they light up like stars. When you are thoughtful, they deepen. When you look at someone you care about, there is a softness that makes everything feel safe.\n\nI could get lost in your eyes forever. And I would still be finding new constellations.\n\n— Hamid" },
  { title: 'Her Kindness', content: "Urwa,\n\nKindness is not just something you do — it is something you are. It is woven into your being, so deeply that I wonder if you even notice it anymore.\n\nYou are kind when it is easy, and you are kind when it is impossible. You are kind to people who may not deserve it, simply because that is who you are.\n\nYou care about feelings more than being right. You think about others before yourself. You give and give and give — and somehow, the giving never runs out.\n\nThe world does not deserve your kindness. But I am grateful every single day that it exists anyway.\n\n— Hamid" },
  { title: 'Jamil-e-Husn', content: "My beloved Jamil-e-Husn,\n\nJamil-e-Husn — the beauty of beauties.\n\nI call you this because there is no other way to describe you. You are not just beautiful. You are beauty itself, walking among us.\n\nWhen poets write about beauty, they write about you — even if they have never met you. Because you are the definition they were trying to capture.\n\nJamil-e-Husn. Urwa. My heart's most beautiful thought.\n\nI will spend my life trying to be worthy of existing in the same world as your beauty.\n\n— Hamid" },
];

function LoveLettersSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [openLetter, setOpenLetter] = useState<number | null>(null);

  const openLoveLetter = (i: number) => { setOpenLetter(i); };
  const closeLoveLetter = () => setOpenLetter(null);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}>
        <p className="tracking-[0.4em] text-xs uppercase mb-3" style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.65)' : 'rgba(255,182,193,0.5)' }}>Letters of devotion</p>
        <h2 className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          Words Written for{' '}<span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>You, URWA</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
      </motion.div>

      {openLetter === null && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-2xl">
          {loveLetters.map((letter, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16,1,0.3,1] }} whileHover={{ y: -6, scale: 1.02 }} onClick={() => openLoveLetter(i)}
              className="rounded-xl p-6 cursor-pointer relative overflow-hidden transition-colors duration-700"
              style={{ background: isLily ? 'linear-gradient(160deg, rgba(255,200,220,0.09) 0%, rgba(255,180,210,0.04) 100%)' : 'linear-gradient(160deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.12)', boxShadow: isLily ? '0 6px 28px rgba(255,150,190,0.1)' : '0 6px 28px rgba(0,0,0,0.12)' }}>
              <div className="absolute top-0 left-0 right-0 h-16" style={{ background: isLily ? 'linear-gradient(to bottom, rgba(255,180,210,0.07), transparent)' : 'linear-gradient(to bottom, rgba(255,130,160,0.045), transparent)' }} />
              <div className="flex items-center gap-3.5">
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.3), rgba(255,150,190,0.18))' : 'linear-gradient(135deg, rgba(255,130,160,0.2), rgba(200,80,120,0.12))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: isLily ? 'rgba(255,200,225,0.85)' : 'rgba(255,182,193,0.75)', fontFamily: 'Georgia, serif', fontSize: '0.9rem' }}>&#9829;</span>
                </div>
                <h3 className="gradient-text" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 400 }}>{letter.title}</h3>
              </div>
              <p style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.72rem', color: isLily ? 'rgba(235,195,215,0.55)' : 'rgba(200,185,205,0.5)', letterSpacing: '0.08em', marginTop: '10px' }}>Click to read letter</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* Letter overlay — close always visible */}
      <AnimatePresence>
        {openLetter !== null && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10"
            style={{ background: isLily ? 'rgba(30,10,25,0.88)' : 'rgba(8,6,14,0.94)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="w-full max-w-lg relative" initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.65, ease: [0.16,1,0.3,1] }}>
              {/* Always-visible close button */}
              <button onClick={closeLoveLetter}
                className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all"
                style={{ background: isLily ? 'linear-gradient(135deg, rgba(255,180,210,0.35), rgba(255,150,190,0.22))' : 'linear-gradient(135deg, rgba(255,130,160,0.25), rgba(180,60,100,0.18))', border: isLily ? '1px solid rgba(255,180,210,0.5)' : '1px solid rgba(255,182,193,0.35)', color: isLily ? 'rgba(255,220,235,0.95)' : 'rgba(255,210,225,0.9)', cursor: 'pointer', fontSize: '18px', fontWeight: 300, lineHeight: 1 }}>
                ×
              </button>
              <div className="rounded-2xl overflow-hidden transition-colors duration-700"
                style={{ background: isLily ? 'linear-gradient(170deg, rgba(255,200,220,0.08) 0%, rgba(255,180,210,0.04) 100%)' : 'linear-gradient(170deg, rgba(255,245,250,0.055) 0%, rgba(255,250,252,0.025) 100%)', border: isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.16)', boxShadow: isLily ? '0 0 80px rgba(255,150,190,0.15), 0 24px 70px rgba(0,0,0,0.3)' : '0 0 80px rgba(255,100,140,0.12), 0 24px 70px rgba(0,0,0,0.35)' }}>
                <div className="p-8 md:p-11 max-h-[80vh] overflow-y-auto">
                  <div className="absolute inset-0 pointer-events-none">
                    <div style={{ position: 'absolute', left: '25%', top: 0, bottom: 0, width: '1px', background: isLily ? 'linear-gradient(to bottom, rgba(255,180,210,0.06), transparent)' : 'linear-gradient(to bottom, rgba(0,0,0,0.025), transparent)' }} />
                    <div style={{ position: 'absolute', left: '75%', top: 0, bottom: 0, width: '1px', background: isLily ? 'linear-gradient(to bottom, rgba(255,180,210,0.06), transparent)' : 'linear-gradient(to bottom, rgba(0,0,0,0.025), transparent)' }} />
                  </div>
                  <div className="text-center mb-5">
                    <span style={{ color: isLily ? 'rgba(255,180,210,0.75)' : 'rgba(255,182,193,0.7)', fontSize: '1.6rem', fontFamily: 'Georgia, serif', marginRight: '8px' }}>&#9829;</span>
                    <h2 className="gradient-text" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 400, display: 'inline' }}>{loveLetters[openLetter].title}</h2>
                    <div className="mx-auto mt-3" style={{ width: '70px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.5), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.45), transparent)' }} />
                  </div>
                  <div className="transition-colors duration-700"
                    style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.95rem, 2.4vw, 1.1rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(245,218,232,0.92)' : 'rgba(205,190,210,0.92)', lineHeight: 2.15, whiteSpace: 'pre-line' }}>
                    {loveLetters[openLetter].content}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==================== ENDING SECTION ==================== */
const endingLines = [
  'Urwa,', "I don't know what the future holds.", '',
  'I only know that meeting you changed something in me.',
  'You made ordinary days feel lighter.',
  'You made me notice beauty in small things again.', '',
  'Whatever happens, I hope life gives you happiness, peace and people who cherish you.', '',
  'And if life ever gives me the chance...', 'I would still choose you.', '',
  '— Hamid',
];

function EndingSection() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 350);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started || currentLine >= endingLines.length) return;
    const line = endingLines[currentLine];
    if (!line) {
      const t = setTimeout(() => { setVisibleLines((v) => [...v, currentLine]); setCurrentLine((n) => n + 1); setDisplayedText(''); setCharIndex(0); }, 350);
      return () => clearTimeout(t);
    }
    if (charIndex < line.length) {
      const t = setTimeout(() => { setDisplayedText(line.slice(0, charIndex + 1)); setCharIndex((c) => c + 1); }, 42);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setVisibleLines((v) => [...v, currentLine]); setDisplayedText(''); setCharIndex(0); setCurrentLine((n) => n + 1); }, 720);
      return () => clearTimeout(t);
    }
  }, [started, currentLine, charIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4">
      <motion.div className="relative w-full max-w-2xl text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} onViewportEnter={() => setIsInView(true)} transition={{ duration: 1.2 }}>
        <AnimatePresence>
          {isInView && started && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
              <div className="absolute inset-0 -z-10" style={{ background: isLily ? 'radial-gradient(ellipse at 50% 50%, rgba(255,150,190,0.08), transparent 60%)' : 'radial-gradient(ellipse at 50% 50%, rgba(255,130,160,0.06), transparent 60%)' }} />
              {visibleLines.map((lineIdx) => (
                <motion.p key={lineIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="transition-colors duration-700"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: lineIdx === 0 ? 'clamp(1.35rem, 3.5vw, 1.8rem)' : lineIdx === endingLines.length - 1 ? 'clamp(1.1rem, 2.8vw, 1.4rem)' : 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 300, fontStyle: lineIdx === 0 || lineIdx === endingLines.length - 1 ? 'italic' : 'normal',
                    color: endingLines[lineIdx].includes('Urwa') ? (isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,200,215,0.95)') : lineIdx === endingLines.length - 1 ? (isLily ? 'rgba(255,180,210,0.82)' : 'rgba(255,182,193,0.8)') : (isLily ? 'rgba(235,205,220,0.85)' : 'rgba(205,190,210,0.85)'),
                    lineHeight: endingLines[lineIdx] === '' ? 1.5 : 2.1, marginBottom: endingLines[lineIdx] === '' ? '0.3rem' : '0.5rem' }}>
                  {endingLines[lineIdx]}
                </motion.p>
              ))}
              {currentLine < endingLines.length && endingLines[currentLine] && (
                <p className="transition-colors duration-700"
                  style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: currentLine === 0 ? 'clamp(1.35rem, 3.5vw, 1.8rem)' : currentLine === endingLines.length - 1 ? 'clamp(1.1rem, 2.8vw, 1.4rem)' : 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 300, fontStyle: currentLine === 0 ? 'italic' : 'normal',
                    color: currentLine === 0 || currentLine === endingLines.length - 1 ? (isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,200,215,0.95)') : (isLily ? 'rgba(235,205,220,0.85)' : 'rgba(205,190,210,0.85)'),
                    lineHeight: 2.1, marginBottom: '0.5rem' }}>
                  {displayedText}
                  <span style={{ display: 'inline-block', width: '2px', height: '1.05em', background: isLily ? 'rgba(255,180,210,0.8)' : 'rgba(255,182,193,0.75)', marginLeft: '1px', verticalAlign: 'text-bottom', animation: 'blink 0.55s step-end infinite' }} />
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ==================== FINAL FOOTER ==================== */
function FinalFooter() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  return (
    <footer className="relative py-12 px-4 text-center">
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.85 }}>
        <div className="mx-auto mb-5" style={{ width: '50px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,180,210,0.38), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.3), transparent)' }} />
        <p className="transition-colors duration-700" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(0.95rem, 2.5vw, 1.15rem)', fontStyle: 'italic', fontWeight: 300, color: isLily ? 'rgba(220,185,210,0.6)' : 'rgba(190,175,195,0.55)', letterSpacing: '0.04em' }}>
          Made by <span className="gradient-text" style={{ fontStyle: 'normal' }}>Hamid</span> for{' '}
          <span className="gradient-text" style={{ fontStyle: 'normal' }}>Jamil-e-Husn (URWA)</span>
        </p>
      </motion.div>
    </footer>
  );
}

/* ==================== SHARED ==================== */
function SectionDivider() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';
  return (
    <div className="flex items-center justify-center py-3 px-6">
      <motion.div initial={{ scaleX: 0, opacity: 0 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: 'easeOut' }} className="flex-1 transition-colors duration-700"
        style={{ height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.25), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.18), transparent)' }} />
      <div className="mx-3 flex items-center gap-1.5 transition-all duration-700" style={{ opacity: isLily ? 0.45 : 0.28 }}>
        <svg width="22" height="22" viewBox="0 0 100 100">
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <ellipse key={i} cx={50 + 22 * Math.cos((a * Math.PI) / 180)} cy={50 + 22 * Math.sin((a * Math.PI) / 180)} rx={12} ry={20} fill={isLily ? '#ffcce0' : '#f0f0f5'} opacity={isLily ? 0.85 : 0.65} transform={`rotate(${a + 90}, ${50 + 22 * Math.cos((a * Math.PI) / 180)}, ${50 + 22 * Math.sin((a * Math.PI) / 180)})`} />
          ))}
          <circle cx="50" cy="50" r={8} fill={isLily ? '#ffe8f5' : '#fffde5'} opacity={0.92} />
        </svg>
        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: isLily ? 'rgba(255,180,210,0.6)' : 'rgba(255,182,193,0.5)' }} />
        <svg width="22" height="22" viewBox="0 0 100 100">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
            <ellipse key={i} cx={50 + 18 * Math.cos((a * Math.PI) / 180)} cy={50 + 18 * Math.sin((a * Math.PI) / 180)} rx={11} ry={19} fill={isLily ? '#2a2832' : '#3a2858'} opacity={isLily ? 0.5 : 0.65} transform={`rotate(${a + 90}, ${50 + 18 * Math.cos((a * Math.PI) / 180)}, ${50 + 18 * Math.sin((a * Math.PI) / 180)})`} />
          ))}
          <circle cx="50" cy="50" r={9} fill={isLily ? '#1a1820' : '#2a1a42'} opacity={0.92} />
        </svg>
      </div>
      <motion.div initial={{ scaleX: 0, opacity: 0 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: 'easeOut' }} className="flex-1 transition-colors duration-700"
        style={{ height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.25), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.18), transparent)' }} />
    </div>
  );
}
