import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';

/* ═══════════════════════════════════════════════════════
   GLOBAL SIDE FLOWERS — fixed overlay, always visible
═══════════════════════════════════════════════════════ */
export default function SideFlowers() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
        <HangingLily isLily={isLily} />
        <GrowingDarkFlower isLily={isLily} />
        {/* Dark theme: glowing bulbs on the left side */}
        {!isLily && <DarkThemeLeftDecor />}
        {/* Lily theme: extra right-side sparkles */}
        {isLily && <LilyThemeRightDecor />}
      </div>
      {/* Wind-blown pink leaves — only in lily theme */}
      {isLily && <WindLeaves />}
      {/* Dark theme: drifting golden sparks */}
      {!isLily && <GoldenSparks />}
    </>
  );
}

/* ════════════════════════════════════════════════════════
   DARK THEME LEFT DECORATIONS — glowing yellow bulbs + vines
════════════════════════════════════════════════════════ */
function DarkThemeLeftDecor() {
  const bulbs = [
    { cx: 38, cy: 130, r: 11, delay: 0 },
    { cx: 22, cy: 210, r: 8,  delay: 0.7 },
    { cx: 50, cy: 280, r: 9,  delay: 1.4 },
    { cx: 28, cy: 355, r: 7,  delay: 2.1 },
    { cx: 55, cy: 420, r: 10, delay: 2.8 },
  ];

  return (
    <motion.div
      className="absolute"
      style={{ left: 0, top: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.35 }}
      transition={{ duration: 2, delay: 0.8 }}
    >
      <svg
        width="100"
        height="500"
        viewBox="0 0 100 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Twisting vine that connects bulbs */}
        <path
          d="M75,38 C60,80 30,110 38,145 C46,175 70,195 55,225 C40,255 15,270 22,310 C30,348 65,368 55,408 C48,435 30,450 40,480"
          stroke="rgba(80,40,160,0.35)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="4 6"
        />

        {/* Tiny leaves along vine */}
        {[
          { x: 45, y: 165, r: -30 },
          { x: 35, y: 248, r: 25 },
          { x: 48, y: 332, r: -20 },
          { x: 38, y: 452, r: 15 },
        ].map((l, i) => (
          <motion.ellipse
            key={i}
            cx={l.x} cy={l.y} rx={7} ry={12}
            fill="#1a0840"
            opacity={0.55}
            transform={`rotate(${l.r}, ${l.x}, ${l.y})`}
            animate={{ rotate: [l.r, l.r + 6, l.r - 4, l.r] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          />
        ))}

        {/* Glowing yellow bulbs */}
        {bulbs.map((b, i) => (
          <motion.g key={i}>
            {/* outer glow halo */}
            <motion.circle
              cx={b.cx} cy={b.cy} r={b.r * 2.5}
              fill="rgba(255,200,50,0)"
              animate={{
                r: [b.r * 2.2, b.r * 3.2, b.r * 2.2],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
            />
            {/* mid glow */}
            <motion.circle
              cx={b.cx} cy={b.cy} r={b.r * 1.7}
              fill="rgba(255,210,60,0.18)"
              animate={{ opacity: [0.18, 0.38, 0.18] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: b.delay + 0.2 }}
            />
            {/* bulb body */}
            <motion.circle
              cx={b.cx} cy={b.cy} r={b.r}
              fill="url(#bulbGrad)"
              animate={{ opacity: [0.82, 1, 0.82] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
            />
            {/* highlight sparkle */}
            <circle
              cx={b.cx - b.r * 0.3} cy={b.cy - b.r * 0.3}
              r={b.r * 0.22}
              fill="rgba(255,255,200,0.9)"
            />
            {/* bulb cap */}
            <rect
              x={b.cx - 3} y={b.cy - b.r - 4}
              width={6} height={5} rx={1.5}
              fill="rgba(60,20,120,0.7)"
            />
            {/* thin wire up */}
            <line
              x1={b.cx} y1={b.cy - b.r - 4}
              x2={b.cx} y2={b.cy - b.r - 16}
              stroke="rgba(80,40,160,0.4)"
              strokeWidth="1"
            />
          </motion.g>
        ))}

        {/* SVG gradient def */}
        <defs>
          <radialGradient id="bulbGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#fffde0" />
            <stop offset="40%" stopColor="#ffd84a" />
            <stop offset="100%" stopColor="#ff9800" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   DARK THEME — drifting golden spark particles
════════════════════════════════════════════════════════ */
interface GoldenSpark { id: number; x: number; y: number; size: number; duration: number; delay: number; }

function makeGoldenSpark(id: number): GoldenSpark {
  return {
    id,
    x: Math.random() * 30,       // left side only
    y: 10 + Math.random() * 80,
    size: 2 + Math.random() * 3,
    duration: 5 + Math.random() * 8,
    delay: Math.random() * 12,
  };
}

function GoldenSparks() {
  const sparks = useRef<GoldenSpark[]>(
    Array.from({ length: 18 }, (_, i) => makeGoldenSpark(i))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[21] overflow-hidden">
      {sparks.current.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            background: 'radial-gradient(circle, #ffe878, #ffaa00)',
            boxShadow: `0 0 ${s.size * 3}px rgba(255,200,50,0.8)`,
          }}
          animate={{
            y: [-10, -60, -10],
            x: [0, (Math.random() - 0.5) * 30, 0],
            opacity: [0, 0.35, 0.28, 0],
            scale: [0.5, 1, 0.6, 0],
          }}
          initial={{ opacity: 0 }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   LILY THEME RIGHT DECORATIONS — hanging butterflies + sparkles
════════════════════════════════════════════════════════ */
function LilyThemeRightDecor() {
  const butterflies = [
    { x: 108, y: 160, scale: 0.9, delay: 0 },
    { x: 122, y: 300, scale: 0.65, delay: 1.2 },
    { x: 100, y: 420, scale: 0.75, delay: 2.4 },
  ];

  return (
    <motion.div
      className="absolute"
      style={{ right: 0, top: 0 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.35 }}
      transition={{ duration: 2, delay: 0.6 }}
    >
      <svg width="150" height="500" viewBox="0 0 150 500" fill="none">
        {/* delicate curling vine on right */}
        <path
          d="M75,90 C90,130 120,155 108,190 C96,222 70,238 82,275 C94,310 125,328 122,365 C118,398 95,415 100,452"
          stroke="rgba(255,150,190,0.25)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="3 7"
        />

        {/* Tiny pink sparkle stars along vine */}
        {[
          { x: 96, y: 190 },
          { x: 84, y: 273 },
          { x: 118, y: 365 },
        ].map((p, i) => (
          <motion.g key={i} style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
            {[0, 60, 120, 180, 240, 300].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <line
                  key={angle}
                  x1={p.x} y1={p.y}
                  x2={p.x + 5 * Math.cos(rad)} y2={p.y + 5 * Math.sin(rad)}
                  stroke="rgba(255,150,200,0.7)"
                  strokeWidth="1"
                />
              );
            })}
            <circle cx={p.x} cy={p.y} r={2} fill="rgba(255,200,230,0.9)" />
            <motion.circle
              cx={p.x} cy={p.y} r={6}
              fill="none"
              stroke="rgba(255,150,200,0.3)"
              strokeWidth="0.5"
              animate={{ r: [4, 9, 4], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
            />
          </motion.g>
        ))}

        {/* Butterflies */}
        {butterflies.map((b, i) => (
          <motion.g
            key={i}
            style={{ transformOrigin: `${b.x}px ${b.y}px`, scale: b.scale }}
            animate={{ y: [0, -8, 0], rotate: [0, 3, -2, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
          >
            {/* left wing */}
            <motion.ellipse
              cx={b.x - 12} cy={b.y}
              rx={13} ry={8}
              fill="rgba(255,160,210,0.55)"
              stroke="rgba(255,100,170,0.4)"
              strokeWidth="0.7"
              transform={`rotate(-20, ${b.x - 12}, ${b.y})`}
              animate={{ scaleX: [1, 0.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
            />
            {/* right wing */}
            <motion.ellipse
              cx={b.x + 12} cy={b.y}
              rx={13} ry={8}
              fill="rgba(255,160,210,0.55)"
              stroke="rgba(255,100,170,0.4)"
              strokeWidth="0.7"
              transform={`rotate(20, ${b.x + 12}, ${b.y})`}
              animate={{ scaleX: [1, 0.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
            />
            {/* body */}
            <ellipse cx={b.x} cy={b.y} rx={2} ry={6} fill="rgba(180,60,120,0.7)" />
            {/* antennae */}
            <line x1={b.x} y1={b.y - 6} x2={b.x - 5} y2={b.y - 14} stroke="rgba(200,80,140,0.5)" strokeWidth="0.8" />
            <line x1={b.x} y1={b.y - 6} x2={b.x + 5} y2={b.y - 14} stroke="rgba(200,80,140,0.5)" strokeWidth="0.8" />
            <circle cx={b.x - 5} cy={b.y - 14} r={1.5} fill="rgba(255,140,190,0.8)" />
            <circle cx={b.x + 5} cy={b.y - 14} r={1.5} fill="rgba(255,140,190,0.8)" />
          </motion.g>
        ))}
      </svg>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   WIND LEAVES — pink leaves that burst & drift across screen
════════════════════════════════════════════════════════ */
interface WindLeaf {
  id: number;
  startX: number;
  startY: number;
  travelPx: number;
  travelYPx: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  rotationEnd: number;
  color: string;
  opacity: number;
  shape: number;
}

const leafColors = [
  '#ff85b0', '#ff6fa0', '#ffb3cc', '#ff9abc',
  '#ffd0e4', '#ff78a8', '#ffc0d8', '#ff5590',
  '#ffaac8', '#ffe0ee', '#ff4488', '#ffd8ec',
];

const leafShapes = [
  'M0,-9 C5,-6 8,0 6,6 C4,10 -4,10 -6,6 C-8,0 -5,-6 0,-9 Z',
  'M0,-12 C3,-7 6,2 4,8 C2,11 -2,11 -4,8 C-6,2 -3,-7 0,-12 Z',
  'M0,-8 C5,-5 8,2 6,7 C4,10 -4,10 -6,7 C-8,2 -5,-5 0,-8 Z',
  'M0,-13 C2,-8 3,2 2,9 C1,12 -1,12 -2,9 C-3,2 -2,-8 0,-13 Z',
];

function makeWindLeaf(id: number): WindLeaf {
  const fromLeft = Math.random() > 0.3;
  const startX = fromLeft ? Math.random() * 15 : Math.random() * 30;
  const startY = fromLeft ? 15 + Math.random() * 85 : Math.random() * 25;
  const travelPx = 180 + Math.random() * 220;
  const travelYPx = (Math.random() - 0.35) * 160;

  return {
    id,
    startX,
    startY,
    travelPx,
    travelYPx,
    size: 10 + Math.random() * 22,
    duration: 4 + Math.random() * 7,
    delay: Math.random() * 14,
    rotation: Math.random() * 360,
    rotationEnd: Math.random() * 720 - 360,
    color: leafColors[id % leafColors.length],
    opacity: 0.65 + Math.random() * 0.35,
    shape: Math.floor(Math.random() * leafShapes.length),
  };
}

function WindLeaves() {
  const leaves = useRef<WindLeaf[]>(
    Array.from({ length: 30 }, (_, i) => makeWindLeaf(i))
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[21] overflow-hidden">
      {leaves.current.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{ left: `${leaf.startX}%`, top: `${leaf.startY}%` }}
          animate={{
            x: [0, leaf.travelPx * 0.3, leaf.travelPx],
            y: [0, leaf.travelYPx * 0.5, leaf.travelYPx],
            opacity: [0, Math.min(leaf.opacity, 0.35), Math.min(leaf.opacity, 0.35), 0],
            rotate: [leaf.rotation, leaf.rotation + (leaf.rotationEnd - leaf.rotation) / 2, leaf.rotationEnd],
          }}
          initial={{ opacity: 0 }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.2, 0.8, 1],
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="-14 -14 28 28"
            style={{ filter: 'blur(0.3px) drop-shadow(0 0 5px rgba(255,80,150,0.7))' }}
          >
            <path d={leafShapes[leaf.shape]} fill={leaf.color} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   HANGING WHITE LILY — top-left, dangles + glows bright pink
════════════════════════════════════════════════════════ */
function HangingLily({ isLily }: { isLily: boolean }) {
  const glowFilter = isLily
    ? [
        'drop-shadow(0 0 18px rgba(255,150,210,1))',
        'drop-shadow(0 0 45px rgba(255,80,170,0.9))',
        'drop-shadow(0 0 90px rgba(255,40,140,0.55))',
        'drop-shadow(0 0 140px rgba(255,0,120,0.25))',
      ].join(' ')
    : 'drop-shadow(0 0 3px rgba(180,180,200,0.06))';

  const leaf1Anim = {
    rotate: [0, 8, -5, 12, -3, 6, 0],
    x: [0, -4, 3, -6, 2, -3, 0],
    scaleX: [1, 0.9, 1.05, 0.88, 1.02, 0.95, 1],
  };
  const leaf2Anim = {
    rotate: [0, -10, 6, -14, 4, -8, 0],
    x: [0, 5, -3, 8, -2, 4, 0],
    scaleX: [1, 1.05, 0.9, 1.08, 0.95, 1.02, 1],
  };
  const leaf3Anim = {
    rotate: [0, 6, -8, 4, -10, 5, 0],
    x: [0, -3, 4, -5, 3, -2, 0],
    scaleX: [1, 0.92, 1.06, 0.88, 1.04, 0.94, 1],
  };
  const windTiming = {
    duration: 5.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    times: [0, 0.18, 0.35, 0.52, 0.68, 0.84, 1],
  };

  return (
    <motion.div
      className="absolute"
      style={{ left: '0px', top: 0 }}
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 0.4, y: 0 }}
      transition={{ duration: 2, ease: 'easeOut', delay: 0.2 }}
    >
      <motion.div
        animate={{ rotate: [0, 4, -3, 1.5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: 'top center' }}
      >
        <svg
          width="150"
          height="480"
          viewBox="0 0 150 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: glowFilter, transition: 'filter 1s ease' }}
        >
          {/* Hanging string */}
          <line x1="75" y1="0" x2="75" y2="38"
            stroke={isLily ? 'rgba(255,200,230,0.7)' : 'rgba(150,150,170,0.12)'}
            strokeWidth="1.5" strokeDasharray="3 5" />

          {/* Main stem */}
          <path
            d="M75,38 C72,95 78,155 75,215 C72,268 70,318 72,370"
            stroke={isLily ? '#78cc70' : '#141e10'}
            strokeWidth="4" strokeLinecap="round" fill="none"
            opacity={isLily ? 0.92 : 0.18}
          />

          {/* ── LEAF 1 — upper left ── */}
          <motion.g
            animate={leaf1Anim}
            transition={{ ...windTiming, delay: 0 }}
            style={{ transformOrigin: '74px 115px' }}
          >
            <path
              d="M74,115 C55,102 33,88 20,68 C8,50 16,36 32,48 C46,58 62,88 74,115 Z"
              fill={isLily ? '#6ec866' : '#101a0c'}
              opacity={isLily ? 0.92 : 0.20}
            />
            <path d="M74,115 C58,96 40,72 20,68"
              stroke={isLily ? 'rgba(200,255,195,0.5)' : 'rgba(0,0,0,0.2)'}
              strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M55,100 C50,92 42,84 34,76"
              stroke={isLily ? 'rgba(200,255,195,0.3)' : 'rgba(0,0,0,0.1)'}
              strokeWidth="0.6" fill="none" />
            <path d="M44,88 C40,82 35,78 28,72"
              stroke={isLily ? 'rgba(200,255,195,0.25)' : 'rgba(0,0,0,0.08)'}
              strokeWidth="0.5" fill="none" />
          </motion.g>

          {/* ── LEAF 2 — mid right ── */}
          <motion.g
            animate={leaf2Anim}
            transition={{ ...windTiming, delay: 0.8 }}
            style={{ transformOrigin: '76px 205px' }}
          >
            <path
              d="M76,205 C96,190 118,172 128,150 C138,130 128,116 112,130 C100,142 86,174 76,205 Z"
              fill={isLily ? '#6ec866' : '#101a0c'}
              opacity={isLily ? 0.88 : 0.16}
            />
            <path d="M76,205 C94,185 112,160 128,150"
              stroke={isLily ? 'rgba(200,255,195,0.5)' : 'rgba(0,0,0,0.2)'}
              strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M96,190 C104,178 114,164 120,154"
              stroke={isLily ? 'rgba(200,255,195,0.3)' : 'rgba(0,0,0,0.1)'}
              strokeWidth="0.6" fill="none" />
          </motion.g>

          {/* ── LEAF 3 — lower left ── */}
          <motion.g
            animate={leaf3Anim}
            transition={{ ...windTiming, delay: 1.6 }}
            style={{ transformOrigin: '73px 295px' }}
          >
            <path
              d="M73,295 C56,285 38,268 28,250 C18,234 26,220 42,234 C55,245 67,272 73,295 Z"
              fill={isLily ? '#5abf52' : '#0c160a'}
              opacity={isLily ? 0.82 : 0.14}
            />
            <path d="M73,295 C56,278 40,260 28,250"
              stroke={isLily ? 'rgba(200,255,195,0.45)' : 'rgba(0,0,0,0.15)'}
              strokeWidth="0.9" fill="none" strokeLinecap="round" />
            <path d="M55,283 C48,272 40,263 32,255"
              stroke={isLily ? 'rgba(200,255,195,0.28)' : 'rgba(0,0,0,0.08)'}
              strokeWidth="0.5" fill="none" />
          </motion.g>

          {/* ── Extra small flowers on lily stem (lily theme only) ── */}
          {isLily && (
            <>
              {/* small blossom at leaf 1 junction */}
              <motion.g
                animate={{ rotate: [0, 8, -5, 0], scale: [1, 1.08, 0.96, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                style={{ transformOrigin: '30px 68px' }}
              >
                {[0, 60, 120, 180, 240, 300].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  return (
                    <ellipse key={angle}
                      cx={30 + 8 * Math.cos(rad)} cy={68 + 8 * Math.sin(rad)}
                      rx={4} ry={7}
                      fill="#ffcce6" opacity={0.85}
                      transform={`rotate(${angle + 90}, ${30 + 8 * Math.cos(rad)}, ${68 + 8 * Math.sin(rad)})`}
                    />
                  );
                })}
                <circle cx={30} cy={68} r={4} fill="#ffd8f0" opacity={0.95} />
              </motion.g>
            </>
          )}

          {/* ── Bud ── */}
          <motion.g
            animate={{ y: [0, 4, 0], rotate: [0, 2, -1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            style={{ transformOrigin: '75px 310px' }}
          >
            <path d="M75,370 C71,352 64,338 64,322 C64,308 69,300 75,300 C81,300 86,308 86,322 C86,338 79,352 75,370 Z"
              fill={isLily ? '#c890b8' : '#140a18'}
              opacity={isLily ? 0.82 : 0.20}
            />
            <path d="M75,370 C74,350 73,330 75,300"
              stroke={isLily ? 'rgba(255,220,240,0.4)' : 'rgba(0,0,0,0.15)'}
              strokeWidth="0.7" fill="none" />
          </motion.g>

          {/* ── MAIN BLOOM ── */}
          <motion.g
            animate={{ rotate: [0, 3, -2.5, 1, 0], y: [0, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '75px 418px' }}
          >
            {[30, 90, 150, 210, 270, 330].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 32 * Math.cos(rad);
              const cy = 418 + 32 * Math.sin(rad);
              return (
                <ellipse key={`op${i}`} cx={cx} cy={cy} rx={10} ry={20}
                  fill={isLily ? '#ffcce6' : '#0e080e'}
                  opacity={isLily ? 0.55 : 0.12}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                />
              );
            })}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 26 * Math.cos(rad);
              const cy = 418 + 26 * Math.sin(rad);
              return (
                <ellipse key={`ip${i}`} cx={cx} cy={cy} rx={13} ry={24}
                  fill={isLily ? '#fce0f2' : '#16100e'}
                  opacity={isLily ? 0.97 : 0.28}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                  style={{ filter: isLily ? 'blur(0.2px)' : 'none' }}
                />
              );
            })}
            {isLily && [0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 26 * Math.cos(rad);
              const cy = 418 + 26 * Math.sin(rad);
              return (
                <ellipse key={`bl${i}`} cx={cx} cy={cy} rx={7} ry={14}
                  fill="#ff90c0"
                  opacity={0.35}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                />
              );
            })}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <line key={`v${i}`} x1="75" y1="418"
                  x2={75 + 50 * Math.cos(rad)} y2={418 + 50 * Math.sin(rad)}
                  stroke={isLily ? 'rgba(255,160,210,0.55)' : 'rgba(60,30,80,0.25)'}
                  strokeWidth="0.8" opacity={0.8}
                />
              );
            })}
            {[0, 51, 102, 154, 205, 257, 308].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const len = 14 + (i % 2) * 4;
              return (
                <g key={`s${i}`}>
                  <line x1="75" y1="418"
                    x2={75 + len * Math.cos(rad)} y2={418 + len * Math.sin(rad)}
                    stroke={isLily ? '#e890c0' : '#3a1240'} strokeWidth="1.1"
                    opacity={isLily ? 0.85 : 0.22}
                  />
                  <circle cx={75 + (len + 1) * Math.cos(rad)} cy={418 + (len + 1) * Math.sin(rad)} r="2.5"
                    fill={isLily ? '#ff70b0' : '#5a1a60'} opacity={isLily ? 0.95 : 0.22}
                  />
                </g>
              );
            })}
            <circle cx="75" cy="418" r="14" fill={isLily ? '#fff0f8' : '#0c0808'} opacity={isLily ? 0.98 : 0.35} />
            <circle cx="75" cy="418" r="8" fill={isLily ? '#ffd0ec' : '#2e1030'} opacity={isLily ? 0.92 : 0.28} />
            <circle cx="75" cy="418" r="4" fill={isLily ? '#ffb0d8' : '#4a1840'} opacity={isLily ? 0.88 : 0.22} />
            {isLily && <circle cx="75" cy="418" r="1.5" fill="#ffffff" opacity={0.9} />}
          </motion.g>
        </svg>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════
   GROWING DARK FLOWER — bottom-right, rises up
════════════════════════════════════════════════════════ */
function GrowingDarkFlower({ isLily }: { isLily: boolean }) {
  const glowFilter = !isLily
    ? [
        'drop-shadow(0 0 20px rgba(140,60,220,1))',
        'drop-shadow(0 0 50px rgba(100,30,180,0.85))',
        'drop-shadow(0 0 100px rgba(60,10,130,0.55))',
        'drop-shadow(0 0 160px rgba(30,0,90,0.25))',
      ].join(' ')
    : 'drop-shadow(0 0 3px rgba(30,15,50,0.08))';

  const darkLeaf1 = {
    rotate: [0, -7, 4, -10, 3, -5, 0],
    x: [0, 4, -2, 6, -1, 3, 0],
    scaleX: [1, 1.04, 0.92, 1.06, 0.96, 1.02, 1],
  };
  const darkLeaf2 = {
    rotate: [0, 8, -5, 11, -4, 7, 0],
    x: [0, -3, 2, -5, 1, -2, 0],
    scaleX: [1, 0.94, 1.05, 0.9, 1.03, 0.96, 1],
  };
  const windTiming = {
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    times: [0, 0.18, 0.35, 0.52, 0.68, 0.84, 1],
  };

  return (
    <motion.div
      className="absolute"
      style={{ right: '0px', bottom: 0 }}
      initial={{ opacity: 0, y: 120 }}
      animate={{ opacity: 0.4, y: 0 }}
      transition={{ duration: 2.2, ease: 'easeOut', delay: 0.5 }}
    >
      <motion.div
        animate={{ rotate: [0, -4, 3, -1.5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ transformOrigin: 'bottom center' }}
      >
        <svg
          width="150"
          height="500"
          viewBox="0 0 150 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: glowFilter, transition: 'filter 1s ease', display: 'block' }}
        >
          {/* stem */}
          <path
            d="M75,500 C77,448 73,398 75,348 C77,305 79,260 77,205"
            stroke={!isLily ? '#30105a' : '#0a0410'}
            strokeWidth="4" strokeLinecap="round" fill="none"
            opacity={!isLily ? 0.92 : 0.12}
          />

          {/* ── DARK LEAF 1 ── */}
          <motion.g
            animate={darkLeaf1}
            transition={{ ...windTiming, delay: 0.3 }}
            style={{ transformOrigin: '76px 438px' }}
          >
            <path
              d="M76,438 C54,424 34,406 24,386 C14,366 24,352 40,366 C54,378 68,410 76,438 Z"
              fill={!isLily ? '#180630' : '#060208'}
              opacity={!isLily ? 0.88 : 0.12}
            />
            <path d="M76,438 C58,418 40,396 24,386"
              stroke={!isLily ? 'rgba(110,50,180,0.4)' : 'rgba(0,0,0,0.12)'}
              strokeWidth="0.9" fill="none" strokeLinecap="round" />
            <path d="M55,422 C46,410 36,398 28,390"
              stroke={!isLily ? 'rgba(110,50,180,0.22)' : 'rgba(0,0,0,0.06)'}
              strokeWidth="0.6" fill="none" />
          </motion.g>

          {/* ── DARK LEAF 2 ── */}
          <motion.g
            animate={darkLeaf2}
            transition={{ ...windTiming, delay: 1.2 }}
            style={{ transformOrigin: '74px 328px' }}
          >
            <path
              d="M74,328 C94,312 116,292 126,270 C136,248 124,234 108,250 C96,262 82,296 74,328 Z"
              fill={!isLily ? '#180630' : '#060208'}
              opacity={!isLily ? 0.82 : 0.10}
            />
            <path d="M74,328 C92,308 110,282 126,270"
              stroke={!isLily ? 'rgba(110,50,180,0.4)' : 'rgba(0,0,0,0.12)'}
              strokeWidth="0.9" fill="none" strokeLinecap="round" />
            <path d="M94,312 C104,298 114,282 120,272"
              stroke={!isLily ? 'rgba(110,50,180,0.22)' : 'rgba(0,0,0,0.06)'}
              strokeWidth="0.6" fill="none" />
          </motion.g>

          {/* ── Extra purple mini bloom on dark flower (dark theme) ── */}
          {!isLily && (
            <motion.g
              animate={{ rotate: [0, 6, -4, 0], y: [0, -3, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{ transformOrigin: '120px 272px' }}
            >
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <ellipse key={angle}
                    cx={120 + 10 * Math.cos(rad)} cy={272 + 10 * Math.sin(rad)}
                    rx={5} ry={9}
                    fill="#200840" opacity={0.82}
                    transform={`rotate(${angle + 90}, ${120 + 10 * Math.cos(rad)}, ${272 + 10 * Math.sin(rad)})`}
                  />
                );
              })}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                const rad = (angle * Math.PI) / 180;
                return (
                  <ellipse key={`sh${angle}`}
                    cx={120 + 10 * Math.cos(rad)} cy={272 + 10 * Math.sin(rad)}
                    rx={3} ry={5}
                    fill="#6030b0" opacity={0.4}
                    transform={`rotate(${angle + 90}, ${120 + 10 * Math.cos(rad)}, ${272 + 10 * Math.sin(rad)})`}
                  />
                );
              })}
              <circle cx="120" cy="272" r="6" fill="#2a0850" opacity={0.95} />
              <circle cx="120" cy="272" r="3" fill="#8040d0" opacity={0.9} />
              <circle cx="120" cy="272" r="1.2" fill="#c070ff" opacity={0.98} />
            </motion.g>
          )}

          {/* bud */}
          <motion.g
            animate={{ y: [0, -4, 0], rotate: [0, -2, 1, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            style={{ transformOrigin: '75px 248px' }}
          >
            <path d="M75,205 C70,222 63,235 63,250 C63,262 68,270 75,270 C82,270 87,262 87,250 C87,235 80,222 75,205 Z"
              fill={!isLily ? '#200840' : '#040208'}
              opacity={!isLily ? 0.80 : 0.12}
            />
          </motion.g>

          {/* ── MAIN DARK BLOOM ── */}
          <motion.g
            animate={{ rotate: [0, -3, 2.5, -1, 0], y: [0, -5, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            style={{ transformOrigin: '75px 125px' }}
          >
            {[22, 67, 112, 157, 202, 247, 292, 337].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 30 * Math.cos(rad);
              const cy = 125 + 30 * Math.sin(rad);
              return (
                <ellipse key={`op${i}`} cx={cx} cy={cy} rx={9} ry={18}
                  fill={!isLily ? '#0e0418' : '#020108'}
                  opacity={!isLily ? 0.55 : 0.10}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                />
              );
            })}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 23 * Math.cos(rad);
              const cy = 125 + 23 * Math.sin(rad);
              return (
                <ellipse key={`ip${i}`} cx={cx} cy={cy} rx={12} ry={22}
                  fill={!isLily ? '#12041e' : '#030108'}
                  opacity={!isLily ? 0.94 : 0.14}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                />
              );
            })}
            {!isLily && [0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const cx = 75 + 23 * Math.cos(rad);
              const cy = 125 + 23 * Math.sin(rad);
              return (
                <ellipse key={`sh${i}`} cx={cx} cy={cy} rx={6} ry={13}
                  fill="#5a20a0"
                  opacity={0.30}
                  transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
                />
              );
            })}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <line key={`v${i}`} x1="75" y1="125"
                  x2={75 + 45 * Math.cos(rad)} y2={125 + 45 * Math.sin(rad)}
                  stroke={!isLily ? 'rgba(120,55,200,0.55)' : 'rgba(20,10,35,0.15)'}
                  strokeWidth="0.8" opacity={0.85}
                />
              );
            })}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const len = 13 + (i % 2) * 5;
              return (
                <g key={`s${i}`}>
                  <line x1="75" y1="125"
                    x2={75 + len * Math.cos(rad)} y2={125 + len * Math.sin(rad)}
                    stroke={!isLily ? '#6020a0' : '#150830'} strokeWidth="1.1"
                    opacity={!isLily ? 0.9 : 0.12}
                  />
                  <circle cx={75 + (len + 1) * Math.cos(rad)} cy={125 + (len + 1) * Math.sin(rad)} r="2.5"
                    fill={!isLily ? '#8030c0' : '#200c38'} opacity={!isLily ? 0.96 : 0.12}
                  />
                </g>
              );
            })}
            <circle cx="75" cy="125" r="14" fill={!isLily ? '#1e0630' : '#03010a'} opacity={!isLily ? 0.97 : 0.18} />
            <circle cx="75" cy="125" r="8" fill={!isLily ? '#6020a8' : '#0a0418'} opacity={!isLily ? 0.92 : 0.12} />
            <circle cx="75" cy="125" r="4" fill={!isLily ? '#a040e0' : '#120820'} opacity={!isLily ? 0.9 : 0.12} />
            {!isLily && <circle cx="75" cy="125" r="1.8" fill="#d080ff" opacity={0.98} />}
          </motion.g>

          {/* Ground root dashes */}
          <line x1="75" y1="500" x2="75" y2="472"
            stroke={!isLily ? 'rgba(80,30,130,0.5)' : 'rgba(60,60,60,0.06)'}
            strokeWidth="1.3" strokeDasharray="2 6" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
