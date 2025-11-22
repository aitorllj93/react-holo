import React from 'react';
import { HoloCard } from 'react-holo';
import '../../../src/HoloCard.css';
import '../../../src/effects.css';
import CodeSnippet from './CodeSnippet';
import './EffectDemo.css';

// Placeholder image - SVG data URL with different colors per effect
const getPlaceholderImage = (effect) => {
  const colors = {
    basic: ['#4a5568', '#718096', '#a0aec0'],
    holo: ['#6b46c1', '#3b82f6', '#8b5cf6'],
    cosmos: ['#1e293b', '#3b82f6', '#8b5cf6'],
    rainbow: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
    radiant: ['#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'],
    amazing: ['#fbbf24', '#f59e0b', '#d97706'],
    gold: ['#d97706', '#f59e0b', '#fbbf24'],
    reverse: ['#1e293b', '#334155', '#475569'],
    v: ['#3b82f6', '#8b5cf6', '#ec4899'],
    'v-full-art': ['#06b6d4', '#3b82f6', '#8b5cf6'],
    vmax: ['#6366f1', '#8b5cf6', '#ec4899'],
    'trainer-gallery': ['#ec4899', '#8b5cf6', '#3b82f6'],
    shiny: ['#94a3b8', '#cbd5e1', '#e2e8f0'],
  };

  const effectColors = colors[effect] || colors.holo;
  const gradientStops = effectColors.map((color, i) =>
    `<stop offset="${(i / (effectColors.length - 1)) * 100}%" style="stop-color:${color};stop-opacity:1" />`
  ).join('');

  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 921'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E${gradientStops}%3C/linearGradient%3E%3C/defs%3E%3Crect width='660' height='921' fill='url(%23grad)'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='36' fill='white' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3E${effect}%3C/text%3E%3C/svg%3E`;
};

export default function EffectDemo({ effect, description }) {
  const image = getPlaceholderImage(effect);

  const code = `<HoloCard
  id="${effect}-card"
  name="${effect} effect"
  image="/path/to/image.jpg"
  effect="${effect}"
/>`;

  return (
    <div className="effect-demo">
      <div className="effect-demo__card">
        <HoloCard
          id={`demo-${effect}`}
          name={`${effect} effect demo`}
          image={image}
          effect={effect}
        />
      </div>
      <div className="effect-demo__info">
        <h3 className="effect-demo__title">{effect}</h3>
        {description && <p className="effect-demo__description">{description}</p>}
        <CodeSnippet code={code} language="jsx" />
      </div>
    </div>
  );
}

