import React, { useEffect, useState } from 'react';
import { HERO_PLATES } from '../data/portfolio';

interface HeroSectionProps {
  currentIdx: number;
  swapKey: number;
  onSelect: (idx: number) => void;
  onViewDetails: (idx: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentIdx,
  swapKey,
  onSelect,
  onViewDetails,
}) => {
  const [autoPlay, setAutoPlay] = useState(true);
  const p = HERO_PLATES[currentIdx];
  const total = HERO_PLATES.length;

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      onSelect((currentIdx + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [autoPlay, currentIdx, total, onSelect]);

  const handlePrev = () => {
    setAutoPlay(false);
    onSelect((currentIdx - 1 + total) % total);
  };

  const handleNext = () => {
    setAutoPlay(false);
    onSelect((currentIdx + 1) % total);
  };

  return (
    <div className="hero">
      <div className="h-top mono">
        <span className="h-no">(01)</span>
        <span className="h-role">AI &amp; Software Engineer</span>
        <span className="h-meta">{p.top}</span>
      </div>

      <div className="h-left">
        <svg
          className="word-svg"
          viewBox="0 0 150 760"
          preserveAspectRatio="xMidYMid meet"
          aria-label="YOCHIT CHEEDELLA"
        >
          <text
            x="-750"
            y="128"
            transform="rotate(-90)"
            textLength="740"
            lengthAdjust="spacing"
          >
            YOCHIT CHEEDELLA
          </text>
        </svg>
        <div className="word-mobile">YOCHIT CHEEDELLA</div>
      </div>

      <div className="h-mid">
        <div>
          <p className="intro">
            Yochit Cheedella builds intelligent systems and full-stack software:{' '}
            <em>computer vision pipelines, scalable APIs</em> and responsive web products
            engineered for real-world impact.
          </p>
          <div className="btns mono">
            <a
              className="btn"
              href="https://github.com/yochitcheedella"
              target="_blank"
              rel="noopener noreferrer"
            >
              &lt;/&gt; GitHub
            </a>
            <a
              className="btn"
              href="https://www.linkedin.com/in/yochit-cheedella-548530350/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ◍ LinkedIn
            </a>
            <a className="btn" href="#contact">
              Contact ↗
            </a>
            <a
              className="btn primary"
              href="/Yochit_Cheedella_Resume.pdf"
              download="Yochit_Cheedella_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Download Yochit Cheedella Resume PDF"
            >
              Resume ↓
            </a>
          </div>
        </div>

        {/* Enhanced portrait placed in the middle empty whitespace */}
        <figure className="portrait-card">
          <div className="portrait-frame">
            <img
              src="/yochit.jpg"
              alt="Yochit Cheedella — AI and Software Developer portrait"
              loading="eager"
              decoding="async"
            />
          </div>
          <figcaption className="portrait-caption">
            <span>YOCHIT CHEEDELLA</span>
            <strong>AI / SWE</strong>
          </figcaption>
        </figure>

        <div className="gpa">
          <b>9.23</b>
          <div className="mono">
            <span>Cumulative GPA / 10</span>
            <span>B.Tech AI &amp; Data Science · VIT</span>
          </div>
        </div>
      </div>

      <div
        key={swapKey}
        className={`feat ${swapKey > 0 ? 'swap' : ''}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNext();
          if (e.key === 'ArrowLeft') handlePrev();
        }}
        aria-label="About Me Slide Deck"
      >
        <div className="dots" aria-hidden="true">
          <i style={{ left: '46%', top: '14%' }} />
          <i style={{ left: '74%', top: '26%' }} />
          <i style={{ left: '46%', top: '44%' }} />
          <i style={{ left: '74%', top: '50%' }} />
          <i style={{ left: '74%', top: '72%' }} />
        </div>
        <svg className="feat-orbit" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="310" cy="240" r="145" />
          <circle cx="310" cy="240" r="95" />
          <line x1="120" y1="240" x2="400" y2="240" />
          <line x1="310" y1="40" x2="310" y2="400" />
        </svg>

        <div className="feat-top mono">
          <span>
            {p.label} · {p.role}
          </span>
          <div className="slide-controls">
            <button
              type="button"
              className="slide-btn"
              style={{ borderColor: 'var(--red)', color: '#fff', background: 'var(--red)' }}
              onClick={() => onViewDetails(currentIdx)}
            >
              View Details ↓
            </button>
            <button
              type="button"
              className="slide-btn"
              onClick={() => setAutoPlay((a) => !a)}
              title={autoPlay ? 'Pause slides' : 'Auto-play slides'}
            >
              {autoPlay ? '❚❚ Auto' : '▶ Play'}
            </button>
            <button
              type="button"
              className="slide-btn"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              ←
            </button>
            <button
              type="button"
              className="slide-btn"
              onClick={handleNext}
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </div>

        <div className="feat-mid">
          <h2>{p.title}</h2>
          <p>{p.desc}</p>
          <ul className="slide-bullets">
            {p.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>

        <div className="feat-bot">
          <div className="fm">
            {p.meta.map(([label, val]) => (
              <div key={label}>
                <span className="mono">{label}</span>
                <b>{val}</b>
              </div>
            ))}
          </div>
          <div className="big">{p.n}</div>
        </div>

        <div className="slide-progress" aria-hidden="true">
          <span
            style={{ width: `${((currentIdx + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="scrollnote mono">
        Scroll · (02) Archive
        <br />
        Select slide to know about me
      </div>

      <div className="strip">
        {HERO_PLATES.map((plate, i) => (
          <button
            key={plate.n}
            type="button"
            className={i === currentIdx ? 'on' : ''}
            onClick={() => {
              setAutoPlay(false);
              onSelect(i);
            }}
            title={`Click to preview ${plate.title}`}
          >
            <b>{plate.n}</b>
            <span className="mono">{plate.stripShort || plate.short}</span>
            <small className="mono">{plate.group}</small>
          </button>
        ))}
      </div>
    </div>
  );
};
