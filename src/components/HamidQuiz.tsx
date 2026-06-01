import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../ThemeContext';

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ALL_QUESTIONS: Question[] = [
  {
    question: "What is Hamid's full name?",
    options: ["Hamid Raza Khan", "Hamid Riza Hussain", "Hamid Ali Hussain", "Hamid Riza Shah"],
    correctIndex: 1,
    explanation: "Hamid Riza Hussain — the full name of the boy who made you this whole website 🌸",
  },
  {
    question: "What is Hamid's favourite colour?",
    options: ["Red", "Purple", "Yellow", "Blue"],
    correctIndex: 2,
    explanation: "Yellow — bright, warm, impossible to ignore. Just like how he feels around you.",
  },
  {
    question: "What is Hamid's favourite food?",
    options: ["Biryani", "Pizza", "Steak", "Nihari"],
    correctIndex: 2,
    explanation: "Steak. The man has taste. In food AND in people 😌",
  },
  {
    question: "Which sports does Hamid love playing?",
    options: ["Cricket & Swimming", "Football & MMA", "Basketball & Boxing", "Tennis & Running"],
    correctIndex: 1,
    explanation: "Football and MMA — though he'd be the first to admit he's still working on the skills 😂",
  },
  {
    question: "What is Hamid's favourite cartoon?",
    options: ["Tom & Jerry", "Naruto", "Doraemon", "Dragon Ball Z"],
    correctIndex: 2,
    explanation: "Doraemon forever 💙 Some things you never grow out of.",
  },
  {
    question: "Is Hamid a morning person or a night owl?",
    options: ["Morning person", "Night owl", "Both equally", "Neither, he just sleeps"],
    correctIndex: 1,
    explanation: "Night owl through and through. The best conversations happen after midnight anyway.",
  },
  {
    question: "How would Hamid's friends describe him in one word?",
    options: ["Funny", "Quiet", "Tall", "Dramatic"],
    correctIndex: 2,
    explanation: "Tall. That's the word. Just... tall 😭",
  },
  {
    question: "What makes Hamid genuinely happy?",
    options: ["Playing football", "Watching movies", "Talking to you", "Eating steak"],
    correctIndex: 2,
    explanation: "Talking to you, Urwa. That's his real answer. Not even a little bit staged 🥺",
  },
  {
    question: "What is Hamid's biggest fear?",
    options: ["Heights", "Losing you", "The dark", "Failure"],
    correctIndex: 1,
    explanation: "Losing you. He typed it without hesitation. That says everything.",
  },
  {
    question: "What is Hamid bad at?",
    options: ["Cooking", "Singing", "Everything (his words)", "Directions"],
    correctIndex: 2,
    explanation: "His exact answer was 'everything' 😂 Honest king.",
  },
  {
    question: "What was the first thing Hamid noticed about you?",
    options: ["Your smile", "Your kindness", "Your eyes", "Your laugh"],
    correctIndex: 1,
    explanation: "Your kindness. It's the thing that got him from the very start.",
  },
  {
    question: "What song reminds Hamid of you?",
    options: ["Tum Hi Ho", "M.", "Tera Hua", "Raabta"],
    correctIndex: 1,
    explanation: "M. — just the letter. Simple and quietly everything.",
  },
  {
    question: "If Hamid could take you anywhere, where would he go?",
    options: ["Paris", "Maldives", "Switzerland", "Istanbul"],
    correctIndex: 2,
    explanation: "Switzerland 🏔️ Snow, mountains, and you. He's already planned it in his head.",
  },
  {
    question: "Does Hamid prefer cats or dogs?",
    options: ["Dogs", "Cats", "Both", "Neither"],
    correctIndex: 1,
    explanation: "Cats. Soft, elegant, does what they want. He respects that energy.",
  },
  {
    question: "What is Hamid's go-to late night snack?",
    options: ["Chips", "Ice cream", "Anything available", "Nothing, he sleeps"],
    correctIndex: 2,
    explanation: "Literally anything. He is not picky when it is 2am 😂",
  },
  {
    question: "If Hamid had one superpower, what would it be?",
    options: ["Flying", "Time travel", "Being your husband", "Invisibility"],
    correctIndex: 2,
    explanation: "Being your husband. He said this. Out loud. With confidence 💍",
  },
  {
    question: "What is Hamid's biggest dream?",
    options: ["Becoming a footballer", "Travelling the world", "Living life with you", "Starting a business"],
    correctIndex: 2,
    explanation: "To live life with you, Urwa. That's the whole dream.",
  },
  {
    question: "What does Hamid want you to always remember about him?",
    options: ["That he tried his best", "That he was always there", "That he was never a bad choice", "That he loved you most"],
    correctIndex: 2,
    explanation: "That he was never a bad choice — and always will be a great one. Remember that 💜",
  },
];

const QUEUE_KEY = 'urwa_quiz_queue';
const BATCH = 5;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pull BATCH question indices from a persistent shuffled queue
function getBatch(): number[] {
  try {
    const raw = sessionStorage.getItem(QUEUE_KEY);
    let queue: number[] = raw ? JSON.parse(raw) : [];
    const result: number[] = [];
    while (result.length < BATCH) {
      if (!queue.length) queue = shuffle(ALL_QUESTIONS.map((_, i) => i));
      result.push(queue.shift()!);
    }
    sessionStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    return result;
  } catch {
    return shuffle(ALL_QUESTIONS.map((_, i) => i)).slice(0, BATCH);
  }
}

const smooth = [0.16, 1, 0.3, 1] as const;

function getRating(score: number): { emoji: string; label: string; message: string } {
  if (score === 5) return { emoji: '💜', label: "Perfect score!", message: "5 out of 5. You actually know him. That's not luck — that's love." };
  if (score === 4) return { emoji: '🌸', label: "So close!", message: "4 out of 5. You know him really well. One slipped through — ask him about it." };
  if (score === 3) return { emoji: '🌙', label: "Not bad at all", message: "3 out of 5. You're paying attention. He noticed." };
  if (score === 2) return { emoji: '✨', label: "Getting there", message: "2 out of 5. There's still so much to learn. Good thing you keep coming back." };
  return { emoji: '😂', label: "You have work to do", message: "He's going to tease you about this. Lovingly. Forever." };
}

export default function HamidQuiz() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';

  const batchRef = useRef<number[] | null>(null);
  if (!batchRef.current) batchRef.current = getBatch();
  const batch = batchRef.current;

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [direction, setDirection] = useState(1);

  const q = ALL_QUESTIONS[batch[current]];
  const score = answers.filter(Boolean).length;

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    const correct = i === q.correctIndex;
    setTimeout(() => {
      const newAnswers = [...answers, correct];
      setAnswers(newAnswers);
      if (current + 1 < BATCH) {
        setDirection(1);
        setTimeout(() => {
          setCurrent(c => c + 1);
          setSelected(null);
        }, 80);
      } else {
        setTimeout(() => setShowResult(true), 300);
      }
    }, 1600);
  };

  const cardBg = isLily
    ? 'linear-gradient(160deg, rgba(255,200,220,0.08) 0%, rgba(255,180,210,0.04) 100%)'
    : 'linear-gradient(160deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.02) 100%)';
  const cardBorder = isLily ? '1px solid rgba(255,180,210,0.22)' : '1px solid rgba(255,182,193,0.14)';
  const accent = isLily ? 'rgba(255,160,200,0.9)' : 'rgba(255,182,193,0.85)';

  const rating = getRating(score);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4">
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: smooth }}
      >
        <p className="tracking-[0.4em] text-xs uppercase mb-3 transition-colors duration-700"
          style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, color: isLily ? 'rgba(255,180,210,0.65)' : 'rgba(255,182,193,0.5)' }}>
          a little test
        </p>
        <h2 className="transition-colors duration-700"
          style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.95)' : 'rgba(255,225,235,0.94)' }}>
          How well do you know{' '}
          <span className="gradient-text" style={{ fontStyle: 'normal', fontWeight: 400 }}>Hamid?</span>
        </h2>
        <div className="mx-auto mt-4" style={{ width: '90px', height: '1px', background: isLily ? 'linear-gradient(90deg, transparent, rgba(255,160,200,0.6), transparent)' : 'linear-gradient(90deg, transparent, rgba(255,182,193,0.55), transparent)' }} />
        {!showResult && (
          <p className="mt-4 transition-colors duration-700"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: '0.92rem', color: isLily ? 'rgba(210,180,200,0.5)' : 'rgba(185,170,195,0.45)' }}>
            5 questions · new ones every visit
          </p>
        )}
      </motion.div>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key={`q-${current}`}
            className="w-full max-w-xl"
            initial={{ opacity: 0, x: direction * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -30 }}
            transition={{ duration: 0.45, ease: smooth }}
          >
            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mb-8">
              {Array.from({ length: BATCH }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    width: i === current ? 24 : 6,
                    background: i < current
                      ? (isLily ? 'rgba(255,160,200,0.75)' : 'rgba(255,182,193,0.65)')
                      : i === current
                        ? (isLily ? 'rgba(255,180,210,0.9)' : 'rgba(255,182,193,0.85)')
                        : (isLily ? 'rgba(255,180,210,0.18)' : 'rgba(255,182,193,0.15)'),
                  }}
                  transition={{ duration: 0.4, ease: smooth }}
                  style={{ height: 6, borderRadius: 3 }}
                />
              ))}
            </div>

            {/* Question card */}
            <motion.div
              className="rounded-2xl p-7 md:p-9 mb-5 transition-all duration-700"
              style={{ background: cardBg, border: cardBorder, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', boxShadow: isLily ? '0 8px 50px rgba(255,130,180,0.1)' : '0 8px 50px rgba(0,0,0,0.18)' }}
            >
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.1rem, 2.8vw, 1.4rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,220,235,0.95)' : 'rgba(240,220,235,0.93)', lineHeight: 1.75, marginBottom: '1.8rem' }}>
                {q.question}
              </p>
              <div className="flex flex-col gap-3">
                {q.options.map((opt, i) => {
                  let bg = 'transparent';
                  let border = isLily ? '1px solid rgba(255,180,210,0.14)' : '1px solid rgba(255,182,193,0.1)';
                  let color = isLily ? 'rgba(230,205,220,0.82)' : 'rgba(210,195,215,0.8)';
                  if (selected !== null) {
                    if (i === q.correctIndex) {
                      bg = isLily ? 'linear-gradient(135deg, rgba(150,255,180,0.16), rgba(100,220,140,0.09))' : 'linear-gradient(135deg, rgba(120,220,150,0.14), rgba(80,180,110,0.09))';
                      border = '1px solid rgba(130,220,150,0.4)';
                      color = 'rgba(180,255,200,0.95)';
                    } else if (i === selected && selected !== q.correctIndex) {
                      bg = 'linear-gradient(135deg, rgba(255,100,120,0.16), rgba(220,60,90,0.09))';
                      border = '1px solid rgba(255,120,140,0.4)';
                      color = 'rgba(255,180,190,0.95)';
                    }
                  }
                  return (
                    <motion.button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className="text-left rounded-xl px-5 py-3.5"
                      style={{ background: bg, border, color, fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.95rem', letterSpacing: '0.02em', cursor: selected === null ? 'pointer' : 'default', lineHeight: 1.55, transition: 'background 0.35s ease, border-color 0.35s ease, color 0.35s ease' }}
                      whileHover={selected === null ? { x: 5, transition: { duration: 0.2 } } : {}}
                      whileTap={selected === null ? { scale: 0.98 } : {}}
                    >
                      <span style={{ opacity: 0.4, marginRight: '10px', fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}>
                        {String.fromCharCode(65 + i)}.
                      </span>
                      {opt}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Explanation */}
            <AnimatePresence>
              {selected !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: smooth }}
                  className="rounded-xl px-6 py-4 text-center"
                  style={{ background: isLily ? 'rgba(255,180,210,0.06)' : 'rgba(255,182,193,0.04)', border: isLily ? '1px solid rgba(255,180,210,0.16)' : '1px solid rgba(255,182,193,0.1)' }}
                >
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: '1rem', color: isLily ? 'rgba(255,210,230,0.88)' : 'rgba(230,210,225,0.85)', lineHeight: 1.75 }}>
                    {q.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            className="w-full max-w-xl text-center"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: smooth }}
          >
            <div className="rounded-2xl p-10 md:p-14 transition-all duration-700"
              style={{ background: cardBg, border: cardBorder, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', boxShadow: isLily ? '0 8px 70px rgba(255,130,180,0.13)' : '0 8px 70px rgba(0,0,0,0.22)' }}>
              <motion.p
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.55, ease: smooth }}
                style={{ fontSize: '3rem', marginBottom: '0.5rem' }}
              >
                {rating.emoji}
              </motion.p>
              <motion.p
                className="gradient-text"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.55, ease: smooth }}
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.3rem, 3.2vw, 1.8rem)', fontWeight: 400, fontStyle: 'italic', marginBottom: '0.4rem' }}
              >
                {score} / {BATCH}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.55 }}
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 300, fontStyle: 'italic', color: isLily ? 'rgba(255,210,230,0.85)' : 'rgba(235,215,230,0.82)', marginBottom: '1.5rem' }}
              >
                {rating.label}
              </motion.p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: smooth }}
                style={{ width: '60px', height: '1px', margin: '0 auto 1.5rem', background: isLily ? 'linear-gradient(90deg,transparent,rgba(255,160,200,0.5),transparent)' : 'linear-gradient(90deg,transparent,rgba(255,182,193,0.4),transparent)' }}
              />
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: smooth }}
                style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontWeight: 300, fontSize: 'clamp(0.92rem, 2.3vw, 1.05rem)', color: isLily ? 'rgba(235,205,222,0.82)' : 'rgba(210,192,210,0.8)', lineHeight: 1.9, marginBottom: '2.2rem' }}
              >
                {rating.message}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                style={{ fontFamily: 'Lato, sans-serif', fontWeight: 300, fontSize: '0.72rem', letterSpacing: '0.18em', color: isLily ? 'rgba(210,180,205,0.4)' : 'rgba(185,170,195,0.38)', textTransform: 'uppercase' }}
              >
                Come back for 5 more
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
