import { useEffect, useMemo, useState } from 'react';

import breadOmeletteImg from '../assets/bread-omelette.png';
import busImg from '../assets/bus.png';
import dhoniImg from '../assets/dhoni.png';
import hotWheelsImg from '../assets/hot-wheels.png';
import moonImg from '../assets/moon.png';
import papayaJuiceImg from '../assets/papaya-juice.png';
import pigImg from '../assets/pig.png';
import shivanImg from '../assets/shivan.png';
import vijayImg from '../assets/vijay.png';
import wineImg from '../assets/wine.png';

const SPECIAL_ITEMS = [
  { id: 'moon', label: 'Moii', image: moonImg, align: 'center', top: 10, left: 50, mTop: 8, mLeft: 50, duration: 7.0, delay: 0.1 },
  { id: 'hot-wheels', label: 'Hot Wheels', image: hotWheelsImg, align: 'left', top: 15, left: 15, mTop: 11, mLeft: 16, duration: 5.8, delay: 0.2 },
  { id: 'papaya-juice', label: 'Papaya Juice', image: papayaJuiceImg, align: 'right', top: 16, left: 85, mTop: 11, mLeft: 84, duration: 6.4, delay: 0.35 },
  { id: 'vijay', label: 'Vijay', image: vijayImg, align: 'left', top: 37, left: 10, mTop: 22, mLeft: 12, duration: 5.5, delay: 0.45 },
  { id: 'dhoni', label: 'Dhoni', image: dhoniImg, align: 'right', top: 38, left: 90, mTop: 22, mLeft: 88, duration: 6.1, delay: 0.25 },
  { id: 'shivan', label: 'Shivan', image: shivanImg, align: 'left', top: 61, left: 10, mTop: 77, mLeft: 12, duration: 6.6, delay: 0.5 },
  { id: 'bus', label: '72', image: busImg, align: 'right', top: 62, left: 90, mTop: 77, mLeft: 88, duration: 6.8, delay: 0.3 },
  { id: 'pig', label: 'Pig', image: pigImg, align: 'left', top: 82, left: 19, mTop: 88, mLeft: 24, duration: 5.9, delay: 0.55 },
  { id: 'bread-omelette', label: 'Bread Omelette', image: breadOmeletteImg, align: 'center', top: 89, left: 50, mTop: 92, mLeft: 50, duration: 6.2, delay: 0.6 },
  { id: 'wine', label: '🤫', image: wineImg, align: 'right', top: 82, left: 81, mTop: 88, mLeft: 76, duration: 6.3, delay: 0.4 },
];

const COLORS = ['#ff7aa8', '#ffb3cc', '#ffd166', '#f48fb1', '#e6648f', '#ffe0ec'];

function createAmbientConfetti() {
  const items = [];
  const types = ['heart', 'star', 'confetti', 'dot'];

  for (let i = 0; i < 22; i++) {
    const type = types[i % types.length];
    const side = i % 4;
    let top;
    let left;

    if (side === 0) {
      top = 3 + Math.random() * 14;
      left = 5 + Math.random() * 90;
    } else if (side === 1) {
      top = 83 + Math.random() * 14;
      left = 5 + Math.random() * 90;
    } else if (side === 2) {
      top = 18 + Math.random() * 64;
      left = 2 + Math.random() * 10;
    } else {
      top = 18 + Math.random() * 64;
      left = 88 + Math.random() * 10;
    }

    items.push({
      id: `ambient-${i}`,
      type,
      top: `${top.toFixed(1)}%`,
      left: `${left.toFixed(1)}%`,
      size: 13 + Math.random() * 12,
      color: COLORS[i % COLORS.length],
      duration: 4.8 + Math.random() * 4.5,
      delay: Math.random() * 1.1,
      rotate: Math.floor(Math.random() * 360),
    });
  }

  return items;
}

function DecoIcon({ type, color, size }) {
  if (type === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 21s-7-4.5-9.5-8.5C.5 9.2 2.4 5 6.5 5c2.2 0 4 1.2 5.5 3 1.5-1.8 3.3-3 5.5-3 4.1 0 6 4.2 4 7.5C19 16.5 12 21 12 21z" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" />
      </svg>
    );
  }
  if (type === 'confetti') {
    return (
      <span
        className="deco-confetti"
        style={{
          width: `${size * 0.52}px`,
          height: `${size * 1.15}px`,
          backgroundColor: color,
        }}
      />
    );
  }
  return (
    <span
      className="deco-dot"
      style={{
        width: `${size * 0.55}px`,
        height: `${size * 0.55}px`,
        backgroundColor: color,
      }}
    />
  );
}

export default function FloatingDecorations() {
  const ambientItems = useMemo(() => createAmbientConfetti(), []);
  const [activeId, setActiveId] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div className="floating-decorations" aria-hidden="true">
        {ambientItems.map((item) => (
          <div
            key={item.id}
            className="deco-item"
            style={{
              top: item.top,
              left: item.left,
              '--float-duration': `${item.duration}s`,
              '--float-delay': `${item.delay}s`,
              '--init-rotate': `${item.rotate}deg`,
            }}
          >
            <DecoIcon type={item.type} color={item.color} size={item.size} />
          </div>
        ))}
      </div>

      <div className="special-items-layer">
        {SPECIAL_ITEMS.map((item) => {
          const isOpen = activeId === item.id;
          const posTop = isMobile ? item.mTop : item.top;
          const posLeft = isMobile ? item.mLeft : item.left;

          return (
            <button
              key={item.id}
              type="button"
              className={`special-item is-${item.align} ${isOpen ? 'is-active' : ''}`}
              style={{
                top: `${posTop}%`,
                left: `${posLeft}%`,
                '--item-duration': `${item.duration}s`,
                '--item-delay': `${item.delay}s`,
              }}
              onClick={() => handleToggle(item.id)}
              aria-label={item.label}
              aria-expanded={isOpen}
            >
              {isOpen && <span className="special-label">{item.label}</span>}
              <span className="special-sticker" aria-hidden="true">
                <img src={item.image} alt="" className="special-img" />
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}