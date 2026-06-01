import { useTheme } from '../ThemeContext';

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const isLily = theme === 'lily';

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Deep gradient sky */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #0a0a15 0%, #12101e 20%, #1a0e1e 40%, #120d18 60%, #0d1020 80%, #080812 100%)',
          animation: 'gradientShift 20s ease infinite',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Left ambient glow — lily pink when lily active */}
      <div
        className="absolute transition-all duration-1000"
        style={{
          left: '-5%',
          top: '10%',
          width: '40%',
          height: '80%',
          background: isLily
            ? 'radial-gradient(ellipse at center, rgba(255,180,210,0.12) 0%, rgba(255,160,200,0.06) 40%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(255,255,255,0.04) 0%, rgba(240,248,255,0.02) 40%, transparent 70%)',
          animation: 'glowPulse 8s ease-in-out infinite',
        }}
      />

      {/* Right ambient glow — purple when dark flower active */}
      <div
        className="absolute transition-all duration-1000"
        style={{
          right: '-5%',
          top: '10%',
          width: '40%',
          height: '80%',
          background: isLily
            ? 'radial-gradient(ellipse at center, rgba(60,40,80,0.04) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(100,60,160,0.14) 0%, rgba(60,30,100,0.07) 40%, transparent 70%)',
          animation: 'glowPulse 10s ease-in-out infinite 2s',
        }}
      />

      {/* Center pink bloom */}
      <div
        className="absolute"
        style={{
          left: '50%',
          top: '30%',
          transform: 'translate(-50%, -50%)',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(ellipse at center, rgba(255,130,160,0.06) 0%, rgba(255,100,140,0.03) 40%, transparent 70%)',
          animation: 'glowPulse 12s ease-in-out infinite 1s',
        }}
      />

      {/* Light rays from top */}
      {[15, 35, 50, 65, 85].map((x, i) => (
        <div
          key={i}
          className="absolute light-ray"
          style={{
            left: `${x}%`,
            top: 0,
            width: '1px',
            height: '70%',
            background: 'linear-gradient(to bottom, rgba(255,220,230,0.15), transparent)',
            transform: `rotate(${(i - 2) * 4}deg)`,
            transformOrigin: 'top center',
            animationDelay: `${i * 1.5}s`,
          }}
        />
      ))}

      {/* Star field */}
      {Array.from({ length: 60 }, (_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${(i * 17.3) % 100}%`,
            top: `${(i * 13.7) % 70}%`,
            width: `${(i % 3) + 1}px`,
            height: `${(i % 3) + 1}px`,
            background: 'rgba(255,255,255,0.7)',
            animation: `starTwinkle ${(i % 4) + 2}s ease-in-out ${(i % 5)}s infinite`,
          }}
        />
      ))}

      {/* ====== LEFT SIDE: HANGING LILY FROM TOP ====== */}
      <HangingLily isLily={isLily} />

      {/* ====== RIGHT SIDE: BLACK FLOWER GROWING FROM BOTTOM ====== */}
      <GrowingDarkFlower isLily={isLily} />

      {/* Bottom ground fog */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: '20%',
          background: 'linear-gradient(to top, rgba(10,8,20,0.8), transparent)',
        }}
      />
    </div>
  );
}

/* Hanging lily from top-left with stem */
function HangingLily({ isLily }: { isLily: boolean }) {
  const glowColor = isLily ? 'rgba(255,160,210,0.85)' : 'rgba(200,200,220,0.4)';
  const petalColor = isLily ? '#ffe0f0' : '#c0b8cc';
  const centerColor = isLily ? '#fff5fa' : '#d0c8da';
  const stemColor = isLily ? 'rgba(180,220,170,0.55)' : 'rgba(120,130,140,0.3)';
  const filter = isLily
    ? 'drop-shadow(0 0 8px rgba(255,140,200,0.9)) drop-shadow(0 0 20px rgba(255,100,180,0.55)) drop-shadow(0 0 40px rgba(255,80,170,0.3))'
    : 'drop-shadow(0 0 3px rgba(200,200,220,0.3))';

  return (
    <div
      className="absolute transition-all duration-700"
      style={{ left: '3%', top: 0, width: '110px', transformOrigin: 'top center' }}
    >
      <svg
        width="110"
        height="340"
        viewBox="0 0 110 340"
        style={{ display: 'block', overflow: 'visible' }}
      >
        {/* Stem hanging from top */}
        <path
          d="M55 0 Q52 60 50 120 Q48 200 53 270"
          stroke={stemColor}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          style={{ transition: 'stroke 0.7s' }}
        />
        {/* Leaf on stem */}
        <ellipse
          cx="42" cy="155"
          rx="14" ry="7"
          fill={stemColor}
          transform="rotate(-30, 42, 155)"
          style={{ transition: 'fill 0.7s' }}
        />
        <ellipse
          cx="63" cy="210"
          rx="12" ry="6"
          fill={stemColor}
          transform="rotate(25, 63, 210)"
          style={{ transition: 'fill 0.7s' }}
        />

        {/* Lily flower at bottom of stem */}
        <g
          transform="translate(53, 275)"
          style={{ filter, transition: 'filter 0.7s' }}
        >
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={i}
              cx={22 * Math.cos((angle * Math.PI) / 180)}
              cy={22 * Math.sin((angle * Math.PI) / 180)}
              rx={12}
              ry={21}
              fill={petalColor}
              opacity={isLily ? 0.92 : 0.45}
              transform={`rotate(${angle + 90}, ${22 * Math.cos((angle * Math.PI) / 180)}, ${22 * Math.sin((angle * Math.PI) / 180)})`}
              style={{ transition: 'fill 0.7s, opacity 0.7s' }}
            />
          ))}
          <circle cx={0} cy={0} r={9} fill={centerColor} opacity={isLily ? 0.98 : 0.55} style={{ transition: 'fill 0.7s, opacity 0.7s' }} />
          {/* Stamens */}
          {isLily && [0, 72, 144, 216, 288].map((a, i) => (
            <line
              key={i}
              x1={0} y1={0}
              x2={7 * Math.cos((a * Math.PI) / 180)}
              y2={7 * Math.sin((a * Math.PI) / 180)}
              stroke="rgba(255,200,100,0.8)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Small bud higher up */}
        <g transform="translate(46, 200)" style={{ opacity: isLily ? 0.6 : 0.2, transition: 'opacity 0.7s' }}>
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={i}
              cx={10 * Math.cos((angle * Math.PI) / 180)}
              cy={10 * Math.sin((angle * Math.PI) / 180)}
              rx={5}
              ry={10}
              fill={petalColor}
              transform={`rotate(${angle + 90}, ${10 * Math.cos((angle * Math.PI) / 180)}, ${10 * Math.sin((angle * Math.PI) / 180)})`}
            />
          ))}
          <circle cx={0} cy={0} r={4} fill={centerColor} />
        </g>
      </svg>

      {/* Glow orb behind flower when lily active */}
      {isLily && (
        <div
          style={{
            position: 'absolute',
            left: '18px',
            top: '248px',
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,150,200,0.35) 0%, transparent 70%)',
            animation: 'glowPulse 3s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}

/* Dark flower growing from bottom-right */
function GrowingDarkFlower({ isLily }: { isLily: boolean }) {
  const active = !isLily;
  const petalFill = active ? '#3a1a60' : '#1e1a2a';
  const stemColor = active ? 'rgba(80,50,120,0.6)' : 'rgba(40,35,55,0.3)';
  const centerFill = active ? '#7a40b0' : '#2a2040';
  const filter = active
    ? 'drop-shadow(0 0 8px rgba(100,40,180,0.9)) drop-shadow(0 0 22px rgba(80,20,160,0.6)) drop-shadow(0 0 45px rgba(60,10,140,0.35))'
    : 'none';

  return (
    <div
      className="absolute transition-all duration-700"
      style={{ right: '3%', bottom: 0, width: '110px', transformOrigin: 'bottom center' }}
    >
      <svg
        width="110"
        height="340"
        viewBox="0 0 110 340"
        style={{ display: 'block', overflow: 'visible' }}
      >
        {/* Stem growing from bottom */}
        <path
          d="M57 340 Q60 280 58 220 Q56 150 55 70"
          stroke={stemColor}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          style={{ transition: 'stroke 0.7s' }}
        />
        {/* Leaves */}
        <ellipse
          cx="68" cy="190"
          rx="14" ry="6"
          fill={stemColor}
          transform="rotate(30, 68, 190)"
          style={{ transition: 'fill 0.7s' }}
        />
        <ellipse
          cx="44" cy="135"
          rx="12" ry="5.5"
          fill={stemColor}
          transform="rotate(-25, 44, 135)"
          style={{ transition: 'fill 0.7s' }}
        />

        {/* Main dark flower at top of stem */}
        <g
          transform="translate(55, 65)"
          style={{ filter, transition: 'filter 0.7s' }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx={20 * Math.cos((angle * Math.PI) / 180)}
              cy={20 * Math.sin((angle * Math.PI) / 180)}
              rx={10}
              ry={18}
              fill={petalFill}
              opacity={active ? 0.92 : 0.35}
              transform={`rotate(${angle + 90}, ${20 * Math.cos((angle * Math.PI) / 180)}, ${20 * Math.sin((angle * Math.PI) / 180)})`}
              style={{ transition: 'fill 0.7s, opacity 0.7s' }}
            />
          ))}
          <circle cx={0} cy={0} r={8} fill={centerFill} opacity={active ? 0.98 : 0.4} style={{ transition: 'fill 0.7s, opacity 0.7s' }} />
          {/* Inner detail */}
          {active && [0, 60, 120, 180, 240, 300].map((a, i) => (
            <line
              key={i}
              x1={0} y1={0}
              x2={6 * Math.cos((a * Math.PI) / 180)}
              y2={6 * Math.sin((a * Math.PI) / 180)}
              stroke="rgba(180,100,255,0.6)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Small secondary bud */}
        <g transform="translate(62, 155)" style={{ opacity: active ? 0.55 : 0.15, transition: 'opacity 0.7s' }}>
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={i}
              cx={8 * Math.cos((angle * Math.PI) / 180)}
              cy={8 * Math.sin((angle * Math.PI) / 180)}
              rx={4}
              ry={8}
              fill={petalFill}
              transform={`rotate(${angle + 90}, ${8 * Math.cos((angle * Math.PI) / 180)}, ${8 * Math.sin((angle * Math.PI) / 180)})`}
            />
          ))}
          <circle cx={0} cy={0} r={3.5} fill={centerFill} />
        </g>
      </svg>

      {/* Glow orb when dark flower active */}
      {active && (
        <div
          style={{
            position: 'absolute',
            right: '15px',
            top: '30px',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100,40,180,0.4) 0%, transparent 70%)',
            animation: 'glowPulse 3.5s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
