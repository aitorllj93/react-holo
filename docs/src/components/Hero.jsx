import React from 'react';
import { HoloCard, HoloCardProvider } from 'react-holo';
import '../../../src/HoloCard.css';
import '../../../src/effects.css';
import './Hero.css';

// Placeholder image - SVG data URL
const placeholderImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 660 921'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%236b46c1;stop-opacity:1' /%3E%3Cstop offset='50%25' style='stop-color:%233b82f6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ec4899;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='660' height='921' fill='url(%23grad)'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='48' fill='white' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3Ereact-holo%3C/text%3E%3C/svg%3E";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__container">
        <div className="hero__content">
          <h1 className="hero__title">react-holo</h1>
          <p className="hero__subtitle">
            Create stunning holographic card effects with 3D transforms, advanced CSS effects, and smooth animations.
          </p>
          <div className="hero__buttons">
            <a href="#installation" className="btn">
              Get Started
            </a>
            <a
              href="https://github.com/aitorllamas/react-holo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View on GitHub
            </a>
          </div>
          <div className="hero__features">
            <div className="hero__feature">
              <span className="hero__feature-icon">🎨</span>
              <span>13+ Effects</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-icon">🎮</span>
              <span>Interactive 3D</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-icon">📱</span>
              <span>Mobile Ready</span>
            </div>
            <div className="hero__feature">
              <span className="hero__feature-icon">⚡</span>
              <span>Powered by Framer Motion</span>
            </div>
          </div>
        </div>
        <div className="hero__demo">
          <HoloCardProvider>
            <HoloCard
              id="hero-card"
              name="react-holo showcase"
              image={placeholderImage}
              effect="cosmos"
              showcase={true}
              className="hero__card"
            />
          </HoloCardProvider>
        </div>
      </div>
    </section>
  );
}

