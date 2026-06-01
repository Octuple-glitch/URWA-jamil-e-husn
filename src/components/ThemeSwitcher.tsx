import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      {/* Lily Theme Button */}
      <motion.button
        onClick={() => setTheme('lily')}
        className="relative p-2.5 rounded-full transition-all"
        style={{
          background: theme === 'lily'
            ? 'linear-gradient(135deg, rgba(255,200,220,0.35), rgba(255,180,210,0.22))'
            : 'rgba(255,255,255,0.04)',
          border: theme === 'lily'
            ? '1px solid rgba(255,180,210,0.55)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: theme === 'lily'
            ? '0 0 18px rgba(255,160,200,0.55), 0 0 40px rgba(255,130,180,0.3), 0 0 70px rgba(255,100,160,0.15)'
            : 'none',
          cursor: 'pointer',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Lily Theme"
      >
        <WhiteLilyIcon size={20} active={theme === 'lily'} />
      </motion.button>

      {/* Separator */}
      <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.12)' }} />

      {/* Black Flower Theme Button */}
      <motion.button
        onClick={() => setTheme('blackFlower')}
        className="relative p-2.5 rounded-full transition-all"
        style={{
          background: theme === 'blackFlower'
            ? 'linear-gradient(135deg, rgba(40,20,60,0.6), rgba(25,12,40,0.45))'
            : 'rgba(255,255,255,0.04)',
          border: theme === 'blackFlower'
            ? '1px solid rgba(100,70,140,0.55)'
            : '1px solid rgba(255,255,255,0.08)',
          boxShadow: theme === 'blackFlower'
            ? '0 0 18px rgba(80,50,120,0.6), 0 0 40px rgba(60,30,100,0.35), 0 0 70px rgba(40,15,80,0.2)'
            : 'none',
          cursor: 'pointer',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Black Flower Theme"
      >
        <DarkFlowerIcon size={20} active={theme === 'blackFlower'} />
      </motion.button>
    </motion.div>
  );
}

function WhiteLilyIcon({ size, active }: { size: number; active: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
      style={{ filter: active ? 'drop-shadow(0 0 5px rgba(255,180,210,0.9)) drop-shadow(0 0 12px rgba(255,130,180,0.6))' : 'none' }}>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 22 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 22 * Math.sin((angle * Math.PI) / 180)}
          rx={12}
          ry={18}
          fill={active ? '#ffcce0' : '#b8b5b5'}
          opacity={active ? 0.95 : 0.5}
          transform={`rotate(${angle + 90}, ${50 + 22 * Math.cos((angle * Math.PI) / 180)}, ${50 + 22 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      <circle cx={50} cy={50} r={8} fill={active ? '#ffe8f5' : '#c5c0c0'} opacity={0.98} />
    </svg>
  );
}

function DarkFlowerIcon({ size, active }: { size: number; active: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100"
      style={{ filter: active ? 'drop-shadow(0 0 5px rgba(100,60,150,0.9)) drop-shadow(0 0 12px rgba(70,30,120,0.7))' : 'none' }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 18 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 18 * Math.sin((angle * Math.PI) / 180)}
          rx={10}
          ry={16}
          fill={active ? '#2a1240' : '#2a2a2a'}
          opacity={active ? 0.92 : 0.5}
          transform={`rotate(${angle + 90}, ${50 + 18 * Math.cos((angle * Math.PI) / 180)}, ${50 + 18 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      <circle cx={50} cy={50} r={7} fill={active ? '#7a50aa' : '#1a1a1a'} opacity={0.98} />
    </svg>
  );
}
