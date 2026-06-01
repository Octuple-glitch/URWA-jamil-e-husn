import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

export default function ThemedBackground() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient — lily is pinkish-dark, black is deep purple-dark */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: isLily
            ? 'linear-gradient(165deg, #130a10 0%, #180c14 20%, #1a0d16 40%, #160b12 60%, #110810 80%, #0d060c 100%)'
            : 'linear-gradient(165deg, #08070c 0%, #0c0812 20%, #100a14 40%, #0a0810 60%, #080609 80%, #050406 100%)',
        }}
      />

      {/* Lily theme — warm rose-pink ambient glow */}
      {isLily && (
        <>
          <div
            className="absolute transition-all duration-1000"
            style={{
              left: '-8%',
              top: '5%',
              width: '55%',
              height: '85%',
              background: 'radial-gradient(ellipse at 35% 40%, rgba(255,120,170,0.1) 0%, rgba(255,100,150,0.05) 35%, transparent 65%)',
              animation: 'glowPulse 9s ease-in-out infinite',
            }}
          />
          <div
            className="absolute transition-all duration-1000"
            style={{
              right: '8%',
              top: '15%',
              width: '40%',
              height: '65%',
              background: 'radial-gradient(ellipse at 65% 35%, rgba(255,150,190,0.07) 0%, transparent 55%)',
              animation: 'glowPulse 11s ease-in-out infinite 3s',
            }}
          />
          {/* Extra pink center bloom */}
          <div
            className="absolute transition-all duration-1000"
            style={{
              left: '50%',
              top: '40%',
              transform: 'translate(-50%, -50%)',
              width: '60%',
              height: '60%',
              background: 'radial-gradient(ellipse at center, rgba(255,100,160,0.08) 0%, rgba(220,80,130,0.04) 35%, transparent 65%)',
              animation: 'glowPulse 13s ease-in-out infinite 1s',
            }}
          />
        </>
      )}

      {/* Black flower theme — dark purple mysterious glow */}
      {!isLily && (
        <>
          <div
            className="absolute transition-all duration-1000"
            style={{
              right: '-8%',
              top: '5%',
              width: '45%',
              height: '85%',
              background: 'radial-gradient(ellipse at 65% 40%, rgba(70,50,90,0.08) 0%, rgba(50,30,70,0.04) 35%, transparent 65%)',
              animation: 'glowPulse 9s ease-in-out infinite',
            }}
          />
          <div
            className="absolute transition-all duration-1000"
            style={{
              left: '8%',
              top: '15%',
              width: '35%',
              height: '65%',
              background: 'radial-gradient(ellipse at 35% 35%, rgba(60,40,80,0.05) 0%, transparent 55%)',
              animation: 'glowPulse 11s ease-in-out infinite 3s',
            }}
          />
          <div
            className="absolute transition-all duration-1000"
            style={{
              left: '50%',
              top: '35%',
              transform: 'translate(-50%, -50%)',
              width: '55%',
              height: '55%',
              background: 'radial-gradient(ellipse at center, rgba(255,110,150,0.045) 0%, rgba(220,90,130,0.02) 35%, transparent 65%)',
              animation: 'glowPulse 12s ease-in-out infinite 1.5s',
            }}
          />
        </>
      )}

      {/* Light rays */}
      {[18, 38, 50, 62, 82].map((x, i) => (
        <div
          key={i}
          className="absolute light-ray"
          style={{
            left: `${x}%`,
            top: 0,
            width: '1px',
            height: '65%',
            background: isLily
              ? 'linear-gradient(to bottom, rgba(255,160,200,0.14), transparent)'
              : 'linear-gradient(to bottom, rgba(200,180,220,0.06), transparent)',
            transform: `rotate(${(i - 2) * 4}deg)`,
            transformOrigin: 'top center',
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}

      {/* Stars */}
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${(i * 73.1 + 11) % 100}%`,
            top: `${(i * 47.3 + 7) % 65}%`,
            width: `${(i % 3) * 0.5 + 0.8}px`,
            height: `${(i % 3) * 0.5 + 0.8}px`,
            background: isLily ? 'rgba(255,200,220,0.85)' : 'rgba(180,160,200,0.5)',
            animation: `starTwinkle ${(i % 4) + 2.5}s ease-in-out ${(i % 5)}s infinite`,
          }}
        />
      ))}

      {/* Floating lilies - left */}
      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          left: '4%',
          top: '15%',
          opacity: isLily ? 0.28 : 0.06,
          filter: isLily ? 'drop-shadow(0 0 18px rgba(255,140,190,0.7))' : 'none',
          animation: 'lilyFloat 7s ease-in-out infinite',
        }}
      >
        <LilySVG size={95} isLily={isLily} />
      </motion.div>

      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          left: '10%',
          top: '58%',
          opacity: isLily ? 0.2 : 0.04,
          filter: isLily ? 'drop-shadow(0 0 14px rgba(255,130,180,0.5))' : 'none',
          animation: 'lilyFloat 8s ease-in-out infinite 2s',
        }}
      >
        <LilySVG size={58} isLily={isLily} />
      </motion.div>

      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          left: '18%',
          top: '35%',
          opacity: isLily ? 0.13 : 0.03,
          animation: 'lilyFloat 9s ease-in-out infinite 4s',
        }}
      >
        <LilySVG size={42} isLily={isLily} />
      </motion.div>

      {/* Floating dark flowers - right */}
      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          right: '4%',
          top: '20%',
          opacity: isLily ? 0.06 : 0.24,
          filter: isLily ? 'none' : 'drop-shadow(0 0 18px rgba(80,60,100,0.55))',
          animation: 'lilyFloat 8s ease-in-out infinite reverse',
        }}
      >
        <DarkFlowerSVG size={88} isLily={isLily} />
      </motion.div>

      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          right: '11%',
          top: '55%',
          opacity: isLily ? 0.04 : 0.18,
          filter: isLily ? 'none' : 'drop-shadow(0 0 12px rgba(80,60,100,0.35))',
          animation: 'lilyFloat 9s ease-in-out infinite 3s reverse',
        }}
      >
        <DarkFlowerSVG size={55} isLily={isLily} />
      </motion.div>

      <motion.div
        className="absolute transition-all duration-1000"
        style={{
          right: '18%',
          top: '38%',
          opacity: isLily ? 0.025 : 0.12,
          animation: 'lilyFloat 10s ease-in-out infinite 5s reverse',
        }}
      >
        <DarkFlowerSVG size={38} isLily={isLily} />
      </motion.div>

      {/* Bottom fog */}
      <div
        className="absolute bottom-0 left-0 right-0 transition-all duration-1000"
        style={{
          height: '18%',
          background: isLily
            ? 'linear-gradient(to top, rgba(12,6,10,0.9), transparent)'
            : 'linear-gradient(to top, rgba(5,4,8,0.9), transparent)',
        }}
      />
    </div>
  );
}

function LilySVG({ size, isLily }: { size: number; isLily: boolean }) {
  const c = isLily ? '#ffcce0' : '#3a3842';
  const center = isLily ? '#ffe8f5' : '#2a2832';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 22 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 22 * Math.sin((angle * Math.PI) / 180)}
          rx={12}
          ry={18}
          fill={c}
          opacity={0.72}
          transform={`rotate(${angle + 90}, ${50 + 22 * Math.cos((angle * Math.PI) / 180)}, ${50 + 22 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      <circle cx={50} cy={50} r={8} fill={center} opacity={0.92} />
    </svg>
  );
}

function DarkFlowerSVG({ size, isLily }: { size: number; isLily: boolean }) {
  const petalColor = isLily ? '#2a2832' : '#4a3a5a';
  const centerColor = isLily ? '#1a1820' : '#5a4a6a';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={50 + 18 * Math.cos((angle * Math.PI) / 180)}
          cy={50 + 18 * Math.sin((angle * Math.PI) / 180)}
          rx={10}
          ry={16}
          fill={petalColor}
          opacity={0.65}
          transform={`rotate(${angle + 90}, ${50 + 18 * Math.cos((angle * Math.PI) / 180)}, ${50 + 18 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      <circle cx={50} cy={50} r={7} fill={centerColor} opacity={0.92} />
    </svg>
  );
}
