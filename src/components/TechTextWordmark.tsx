import React, { useRef, useState } from 'react';

export const TechTextWordmark: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverY, setHoverY] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relY = ((e.clientY - rect.top) / rect.height) * 760;
    setHoverY(Math.max(20, Math.min(740, relY)));
  };

  return (
    <div className="tech-word-wrap">
      <svg
        ref={svgRef}
        className="word-svg tech-svg"
        viewBox="0 0 150 760"
        preserveAspectRatio="xMidYMid meet"
        aria-label="YOCHIT CHEEDELLA"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverY(null)}
      >
        <defs>
          <radialGradient
            id="tech-blueprint-mask-grad"
            gradientUnits="userSpaceOnUse"
            cx="75"
            cy={hoverY ?? -300}
            r="145"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="65%" stopColor="white" stopOpacity="0.85" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="tech-outline-mask">
            <rect x="0" y="0" width="150" height="760" fill="black" />
            {hoverY !== null && (
              <circle
                cx="75"
                cy={hoverY}
                r="145"
                fill="url(#tech-blueprint-mask-grad)"
              />
            )}
          </mask>
          <mask id="tech-solid-mask">
            <rect x="0" y="0" width="150" height="760" fill="white" />
            {hoverY !== null && (
              <circle
                cx="75"
                cy={hoverY}
                r="130"
                fill="black"
              />
            )}
          </mask>
        </defs>

        {/* CAD Blueprint frame & measurement ticks */}
        <rect
          x="10"
          y="8"
          width="130"
          height="744"
          className={`tech-cad-frame ${hoverY !== null ? 'active' : ''}`}
        />
        <text x="14" y="20" className="tech-cad-label">
          W:130 · H:744
        </text>
        <text x="14" y="748" className="tech-cad-label">
          {hoverY !== null ? `Y:${Math.round(hoverY)}PX` : 'CAD // ANTONIO'}
        </text>

        {/* Solid fill layer (masked out under cursor) */}
        <text
          x="-744"
          y="126"
          transform="rotate(-90)"
          textLength="724"
          lengthAdjust="spacing"
          className="tech-text-solid"
          mask="url(#tech-solid-mask)"
        >
          YOCHIT CHEEDELLA
        </text>

        {/* Dashed vector blueprint outline layer (always visible on entrance, highlighted under cursor) */}
        <text
          x="-744"
          y="126"
          transform="rotate(-90)"
          textLength="724"
          lengthAdjust="spacing"
          className="tech-text-outline"
        >
          YOCHIT CHEEDELLA
        </text>

        {/* Active signal-red blueprint layer under cursor */}
        {hoverY !== null && (
          <>
            <text
              x="-744"
              y="126"
              transform="rotate(-90)"
              textLength="724"
              lengthAdjust="spacing"
              className="tech-text-cursor-outline"
              mask="url(#tech-outline-mask)"
            >
              YOCHIT CHEEDELLA
            </text>
            <line
              x1="6"
              y1={hoverY}
              x2="144"
              y2={hoverY}
              className="tech-cad-crosshair"
            />
            <circle cx="75" cy={hoverY} r="3.5" className="tech-cad-dot" />
          </>
        )}
      </svg>

      <div className="word-mobile">YOCHIT CHEEDELLA</div>
    </div>
  );
};
