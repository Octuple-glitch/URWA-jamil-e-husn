import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './ThemeContext';
import ThemedBackground from './components/ThemedBackground';
import FallingPetals from './components/FallingPetals';
import FloatingParticles from './components/FloatingParticles';
import CinematicIntro from './components/CinematicIntro';
import ApologyPage from './components/ApologyPage';
import LoveStoryContent from './components/LoveStoryContent';
import ThemeSwitcher from './components/ThemeSwitcher';
import SideFlowers from './components/SideFlowers';
import EasterEggMoon from './components/EasterEggMoon';

// Smooth cubic bezier used everywhere
const smooth = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [showApology, setShowApology] = useState(false);
  const [showMainContent, setShowMainContent] = useState(false);
  const [circleReveal, setCircleReveal] = useState(false);

  const handleIntroComplete = () => {
    setIntroComplete(true);
    setTimeout(() => setShowApology(true), 300);
  };

  const handleEnter = () => {
    setCircleReveal(true);
    setTimeout(() => {
      setShowApology(false);
      setShowMainContent(true);
      setTimeout(() => setCircleReveal(false), 500);
    }, 1100);
  };

  return (
    <ThemeProvider>
      {/* Cinematic intro */}
      <CinematicIntro onComplete={handleIntroComplete} />

      {/* Persistent background layers */}
      <ThemedBackground />
      <FloatingParticles />
      <FallingPetals />

      {introComplete && <SideFlowers />}

      {/* Apology / landing page */}
      <AnimatePresence mode="wait">
        {showApology && !showMainContent && (
          <motion.div
            key="apology"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 1.0, ease: smooth }}
            className="fixed inset-0 z-10 overflow-y-auto"
          >
            <ApologyPage onEnter={handleEnter} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circle reveal overlay — softer fade out */}
      <AnimatePresence>
        {circleReveal && (
          <motion.div
            key="circle-reveal"
            initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 1 }}
            animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              clipPath: { duration: 1.1, ease: smooth },
              opacity: { duration: 0.6, ease: 'easeOut' },
            }}
            className="fixed inset-0 z-30"
            style={{
              background: 'linear-gradient(160deg, #0e0818 0%, #140b1c 40%, #0a0714 100%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Main content */}
      <AnimatePresence>
        {showMainContent && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.1, ease: smooth }}
            className="relative z-20"
          >
            <div className="min-h-screen">
              <LoveStoryContent />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {introComplete && <ThemeSwitcher />}
      {introComplete && <EasterEggMoon />}
    </ThemeProvider>
  );
}
