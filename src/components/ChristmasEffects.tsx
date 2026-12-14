import React from 'react';

export function ChristmasEffects() {
  const snowflakes = Array.from({ length: 22 }, (_, i) => i);
  const bulbs = Array.from({ length: 34 }, (_, i) => i);

  return (
    <>
      <style>{`
        .qazs-christmas-lights {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 15px;
          z-index: 60;
          pointer-events: none;
          display: flex;
          justify-content: space-around;
          align-items: flex-start;
          overflow: hidden;
        }
        .qazs-christmas-wire {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 8px;
          border-bottom: 1px solid rgba(214,190,145,.45);
          border-radius: 0 0 50% 50%;
        }
        .qazs-christmas-bulb {
          position: relative;
          width: 5px;
          height: 7px;
          margin-top: 5px;
          border-radius: 50% 50% 45% 45%;
          background: var(--bulb-color);
          box-shadow: 0 0 7px var(--bulb-color);
          animation: qazs-bulb-glow 2.8s ease-in-out infinite alternate;
          animation-delay: var(--bulb-delay);
        }
        @keyframes qazs-bulb-glow {
          from { opacity: .48; filter: brightness(.8); }
          to { opacity: 1; filter: brightness(1.3); }
        }
        .qazs-snow-layer {
          position: fixed;
          inset: 0;
          overflow: hidden;
          z-index: 40;
          pointer-events: none;
        }
        .qazs-snowflake {
          position: absolute;
          top: -20px;
          color: rgba(220,235,255,.58);
          text-shadow: 0 0 7px rgba(180,215,255,.35);
          animation: qazs-snow-fall var(--snow-duration) linear infinite;
          animation-delay: var(--snow-delay);
          will-change: transform;
        }
        @keyframes qazs-snow-fall {
          0% { transform: translate3d(0,-20px,0) rotate(0deg); }
          50% { transform: translate3d(24px,50vh,0) rotate(120deg); }
          100% { transform: translate3d(-12px,105vh,0) rotate(240deg); }
        }
        .qazs-christmas-card {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 5% 0%, rgba(52,120,246,.19), transparent 48%),
            linear-gradient(120deg,#101e35,#0b1425 65%,#101d32);
          border: 1px solid rgba(130,175,235,.24);
          box-shadow: 0 18px 50px rgba(0,0,0,.22);
        }
        .qazs-christmas-card:after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg,transparent,#d9bd83,#75aaff,transparent);
          opacity: .8;
        }
        @media (prefers-reduced-motion: reduce) {
          .qazs-christmas-bulb,
          .qazs-snowflake {
            animation: none !important;
          }
          .qazs-snowflake { display: none; }
        }
      `}</style>

      <div className="qazs-christmas-lights" aria-hidden="true">
        <div className="qazs-christmas-wire" />
        {bulbs.map((i) => (
          <span
            key={i}
            className="qazs-christmas-bulb"
            style={{
              '--bulb-color': ['#f6d58a', '#8dbaff', '#f1eee2'][i % 3],
              '--bulb-delay': `${(i % 7) * 0.23}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="qazs-snow-layer" aria-hidden="true">
        {snowflakes.map((i) => (
          <span
            key={i}
            className="qazs-snowflake"
            style={{
              left: `${(i * 37 + 8) % 100}%`,
              fontSize: `${7 + (i % 4) * 2}px`,
              '--snow-delay': `${-(i % 11) * 1.8}s`,
              '--snow-duration': `${15 + (i % 8) * 2}s`,
            } as React.CSSProperties}
          >
            {i % 3 === 0 ? '✧' : '•'}
          </span>
        ))}
      </div>
    </>
  );
}
