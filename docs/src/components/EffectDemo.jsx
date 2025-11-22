import { useState, useRef, useEffect } from 'react';
import { HoloCard, useActiveCard } from 'react-holo';
import '../../../src/HoloCard.css';
import { copyToClipboard } from '../utils/copyToClipboard';

import '../../../src/css/cards/base.css'
import '../../../src/css/cards/basic.css'
import '../../../src/css/cards/reverse-holo.css'
import '../../../src/css/cards/regular-holo.css'
import '../../../src/css/cards/cosmos-holo.css'
import '../../../src/css/cards/amazing-rare.css'
import '../../../src/css/cards/radiant-holo.css'
import '../../../src/css/cards/v-regular.css'
import '../../../src/css/cards/v-full-art.css'
import '../../../src/css/cards/v-max.css'
import '../../../src/css/cards/v-star.css'
import '../../../src/css/cards/trainer-full-art.css'
import '../../../src/css/cards/rainbow-holo.css'
import '../../../src/css/cards/rainbow-alt.css'
import '../../../src/css/cards/secret-rare.css'
import '../../../src/css/cards/trainer-gallery-holo.css'
import '../../../src/css/cards/trainer-gallery-v-regular.css'
import '../../../src/css/cards/trainer-gallery-v-max.css'
import '../../../src/css/cards/trainer-gallery-secret-rare.css'
import '../../../src/css/cards/shiny-rare.css'
import '../../../src/css/cards/shiny-v.css'
import '../../../src/css/cards/shiny-vmax.css'
import '../../../src/css/cards/swsh-pikachu.css'

// Override to make effects cover the full card (not just image window)
import '../../../src/effects.css';


import CodeSnippet from './CodeSnippet';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './EffectDemo.css';

// Placeholder image
const getPlaceholderImage = (_effect) => {
  return 'https://babilim.info/_astro/Zeus.Doay67ul_v42bY.webp';
  // TODO: Implement dynamic SVG generation based on effect
  // const colors = {
  //   basic: ['#4a5568', '#718096', '#a0aec0'],
  //   holo: ['#6b46c1', '#3b82f6', '#8b5cf6'],
  //   cosmos: ['#1e293b', '#3b82f6', '#8b5cf6'],
  //   rainbow: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
  //   radiant: ['#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
  //   amazing: ['#fbbf24', '#f59e0b', '#d97706'],
  //   gold: ['#d97706', '#f59e0b', '#fbbf24'],
  //   reverse: ['#1e293b', '#334155', '#475569'],
  //   v: ['#3b82f6', '#8b5cf6', '#ec4899'],
  //   'v-full-art': ['#06b6d4', '#3b82f6', '#8b5cf6'],
  //   vmax: ['#6366f1', '#8b5cf6', '#ec4899'],
  //   'trainer-gallery': ['#ec4899', '#8b5cf6', '#3b82f6'],
  //   shiny: ['#94a3b8', '#cbd5e1', '#e2e8f0'],
  // };
  // const effectColors = colors[effect] || colors.holo;
  // const gradientStops = effectColors.map((color, i) =>
  //   `<stop offset="${(i / (effectColors.length - 1)) * 100}%" style="stop-color:${color};stop-opacity:1" />`
  // ).join('');
  // return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 921'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E${gradientStops}%3C/linearGradient%3E%3C/defs%3E%3Crect width='660' height='921' fill='url(%23grad)'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='36' fill='white' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3E${effect}%3C/text%3E%3C/svg%3E`;
};

// Component for code snippet on the back of the card - using same structure as CodeSnippet
const CardBackCode = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    e.preventDefault();
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="card-back-code" style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(0, 0, 0, 0.95)',
      borderRadius: 'inherit',
      overflow: 'hidden',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{
        padding: '0.6rem 0.8rem',
        background: 'rgba(107, 70, 193, 0.5)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        fontSize: '0.7rem',
        textTransform: 'uppercase',
        color: 'rgba(255, 255, 255, 0.95)',
        fontWeight: 600,
        letterSpacing: '0.1em',
        flexShrink: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.5rem',
        minHeight: 'auto'
      }}>
        <span style={{ flexShrink: 0 }}>JSX</span>
        <button
          type="button"
          onClick={handleCopy}
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onMouseUp={(e) => {
            e.stopPropagation();
          }}
          onPointerDown={(e) => {
            e.stopPropagation();
          }}
          onPointerUp={(e) => {
            e.stopPropagation();
          }}
          onFocus={(e) => {
            e.stopPropagation();
          }}
          onBlur={(e) => {
            e.stopPropagation();
          }}
          tabIndex={-1}
          aria-label="Copy code"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.3rem 0.6rem',
            background: 'rgba(107, 70, 193, 0.3)',
            border: '1px solid rgba(107, 70, 193, 0.5)',
            color: 'rgba(255, 255, 255, 1)',
            borderRadius: '4px',
            fontSize: '0.65rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit',
            fontWeight: 500,
            textTransform: 'none',
            letterSpacing: '0',
            flexShrink: 0,
            whiteSpace: 'nowrap',
            maxWidth: 'fit-content',
            minWidth: 'fit-content',
            width: 'auto',
            height: 'auto',
            lineHeight: '1',
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'auto',
            gridArea: 'unset',
            aspectRatio: 'unset'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(107, 70, 193, 0.4)';
            e.target.style.borderColor = 'rgba(107, 70, 193, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(107, 70, 193, 0.2)';
            e.target.style.borderColor = 'rgba(107, 70, 193, 0.4)';
          }}
        >
          {copied ? (
            <>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="5" y="5" width="9" height="9" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M3 11V3C3 2.44772 3.44772 2 4 2H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Copy
            </>
          )}
        </button>
      </div>
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '1rem',
        boxSizing: 'border-box',
        WebkitOverflowScrolling: 'touch'
      }}>
        <SyntaxHighlighter
          language="jsx"
          style={vscDarkPlus}
          PreTag="div"
          codeTagProps={{ style: { display: 'block', width: '100%' } }}
          customStyle={{
            margin: 0,
            padding: 0,
            borderRadius: 0,
            background: 'transparent',
            fontSize: '0.7rem',
            lineHeight: '1.5',
            fontFamily: 'Monaco, "Courier New", monospace',
            display: 'block',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

// Component for front content with image and effect info
const CardFrontContent = ({ image, effect, description }) => {
  return (
    <div className="card-front-content">
      <img
        src={image}
        alt={effect}
        loading="lazy"
        width="660"
        height="921"
        className="card-front-image"
      />
      <div className="card-front-info">
        <h3>{effect}</h3>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
};

export default function EffectDemo({ effect, description }) {
  const image = getPlaceholderImage(effect);
  const containerRef = useRef(null);
  const { activeCard } = useActiveCard();

  const code = `<HoloCard
    id="${effect}-card"
    name="${effect}"
    image="/path/to/image.jpg"
    effect="${effect}"
  />`;

  useEffect(() => {
    if (containerRef.current && activeCard) {
      // Check if this container has the active card
      const hasActiveCard = containerRef.current.contains(activeCard);
      if (hasActiveCard) {
        containerRef.current.classList.add('has-active-card');
      } else {
        containerRef.current.classList.remove('has-active-card');
      }
    } else if (containerRef.current && !activeCard) {
      containerRef.current.classList.remove('has-active-card');
    }
  }, [activeCard]);

  return (
    <div className="effect-demo">
      <div ref={containerRef} className="effect-demo__card">
        <HoloCard
          id={`demo-${effect}`}
          name={`${effect} effect demo`}
          image={<CardFrontContent image={image} effect={effect} description={description} />}
          backImage={<CardBackCode code={code} />}
          effect={effect}
          onClickAction="popover-flip"
        />
      </div>
    </div>
  );
}

