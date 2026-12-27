import { useState, useCallback, useEffect, useRef } from 'react';
import HeartSVG from './components/HeartSVG';
import SyringeSVG from './components/SyringeSVG';
import ImpactBurst from './components/ImpactBurst';
import FloatingDecorations from './components/FloatingDecorations';
import './App.css';

export default function App() {
  const [stage, setStage] = useState('idle'); // 'idle' | 'launching' | 'impact' | 'revealed'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleSyringeTap = useCallback(() => {
    if (stage !== 'idle') return;

    setStage('launching');

    const impactTimer = setTimeout(() => {
      setStage('impact');
    }, 340);

    const revealTimer = setTimeout(() => {
      setStage('revealed');
    }, 1150);

    timersRef.current = [impactTimer, revealTimer];
  }, [stage]);

  const isHeartExiting = stage === 'revealed';
  const showImpact = stage === 'impact' || stage === 'revealed';
  const isSyringeActive = stage === 'launching' || stage === 'impact';

  return (
    <main className="scene">
      <div className="ambient-glow" aria-hidden="true" />

      <section
        className={`interaction-stage ${isHeartExiting ? 'stage-fade-out' : ''}`}
        aria-hidden={isHeartExiting}
      >
        <div className="heart-anchor">
          <div
            className={`heart-wrapper heart-back ${
              stage === 'impact' ? 'heart-impact' : stage === 'idle' ? 'heart-breathe' : ''
            }`}
          >
            <HeartSVG layer="back" />
          </div>

          {showImpact && stage === 'impact' && <ImpactBurst />}

          <button
            type="button"
            className={`syringe-btn ${
              stage === 'idle' ? 'syringe-float' : ''
            } ${isSyringeActive ? 'syringe-pierce' : ''} ${
              stage === 'revealed' ? 'syringe-gone' : ''
            }`}
            onClick={handleSyringeTap}
            disabled={stage !== 'idle'}
            aria-label="Tap the syringe to launch it through the heart"
          >
            <SyringeSVG />
          </button>

          {stage === 'idle' && (
            <span className="syringe-hint" aria-hidden="true">
              Tap the syringe
            </span>
          )}

          <div
            className={`heart-wrapper heart-front ${
              stage === 'impact' ? 'heart-impact' : stage === 'idle' ? 'heart-breathe' : ''
            }`}
          >
            <HeartSVG layer="front-highlight" />
          </div>
        </div>
      </section>

      {stage === 'revealed' && (
        <section className="celebration-stage" aria-live="polite">
          <FloatingDecorations />
          <div className="wish-card">
            <h1 className="wish-title">HAPPY BIRTHDAY!</h1>
            <div className="wish-divider" aria-hidden="true">
              <span />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#e6648f">
                <path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.4 5 6.5 5c2.2 0 4 1.2 5.5 3 1.5-1.8 3.3-3 5.5-3 4.1 0 6 4.2 4 7.5C19 16.5 12 21 12 21z" />
              </svg>
              <span />
            </div>
            <p className="wish-name">NARMADHA</p>
            <p className="wish-hint">Tap any floating sticker</p>
          </div>
        </section>
      )}
    </main>
  );
}