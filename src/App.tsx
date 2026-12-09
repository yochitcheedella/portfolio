import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { PortfolioSections } from './components/PortfolioSections';
import { ContactFooter } from './components/ContactFooter';
import { GlowCursor } from './components/GlowCursor';

function formatIST(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
}

export function App() {
  const [showGuides, setShowGuides] = useState(true);
  const [darkTheme, setDarkTheme] = useState(
    () => localStorage.getItem('portfolio-theme') === 'dark'
  );
  const [mobileMenu, setMobileMenu] = useState(false);
  const [clock, setClock] = useState(() => formatIST(new Date()));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [swapKey, setSwapKey] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const mode = darkTheme ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    localStorage.setItem('portfolio-theme', mode);
  }, [darkTheme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setClock(formatIST(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('noguides', !showGuides);
  }, [showGuides]);

  const handleSelectPlate = (idx: number) => {
    setCurrentIdx(idx);
    setSwapKey((k) => k + 1);
  };

  const handleViewDetails = (idx: number) => {
    handleSelectPlate(idx);
    document.getElementById('constellation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <GlowCursor />
      <div className="guides" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>

      <header className="bar">
        <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />
        <a className="logo" href="#top">
          YOCHIT CHEEDELLA<sup>®</sup>
        </a>
        <span className="mono coords">16°32&apos;N · 81°31&apos;E</span>
        <span className="mono clock">IST {clock} · +05:30</span>
        <nav className="nav mono">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#leadership">Leadership</a>
          <a href="#journal">Journal</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="bar-actions">
          <button
            type="button"
            className="gridbtn mono"
            aria-label="Toggle light or dark theme"
            onClick={() => setDarkTheme((prev) => !prev)}
          >
            {darkTheme ? 'Light' : 'Dark'}
          </button>
          <button
            type="button"
            className="gridbtn mono"
            aria-label="Toggle column guides"
            onClick={() => setShowGuides((prev) => !prev)}
          >
            Grid <b />
          </button>
          <button
            type="button"
            className="gridbtn mono mobile-menu-btn"
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileMenu}
            onClick={() => setMobileMenu((prev) => !prev)}
          >
            {mobileMenu ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {mobileMenu && (
        <div className="mobile-drawer mono">
          <a href="#projects" onClick={() => setMobileMenu(false)}>
            Projects
          </a>
          <a href="#experience" onClick={() => setMobileMenu(false)}>
            Experience
          </a>
          <a href="#leadership" onClick={() => setMobileMenu(false)}>
            Leadership
          </a>
          <a href="#journal" onClick={() => setMobileMenu(false)}>
            Journal
          </a>
          <a href="#contact" onClick={() => setMobileMenu(false)}>
            Contact
          </a>
          <a
            href="/Yochit_Cheedella_Resume.pdf"
            download="Yochit_Cheedella_Resume.pdf"
            onClick={() => setMobileMenu(false)}
          >
            Resume ↓
          </a>
        </div>
      )}

      <main id="top">
        <HeroSection
          currentIdx={currentIdx}
          swapKey={swapKey}
          onSelect={handleSelectPlate}
          onViewDetails={handleViewDetails}
        />
        <PortfolioSections
          currentIdx={currentIdx}
          onSelectPlate={handleSelectPlate}
          onViewDetails={handleViewDetails}
        />
        <ContactFooter />
      </main>

      {scrollPct > 15 && (
        <a href="#top" className="back-to-top mono" aria-label="Back to top">
          ↑ Top
        </a>
      )}
    </>
  );
}

export default App;
