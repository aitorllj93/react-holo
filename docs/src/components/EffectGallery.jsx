import React from 'react';
import { HoloCardProvider } from 'react-holo';
import '../../../src/HoloCard.css';
import '../../../src/effects.css';
import EffectDemo from './EffectDemo';
import './EffectGallery.css';

const effects = [
  {
    effect: 'basic',
    description: 'Simple glare effect - perfect for subtle holographic touches.'
  },
  {
    effect: 'holo',
    description: 'Classic vertical beam holographic effect with rainbow gradients and scanlines.'
  },
  {
    effect: 'cosmos',
    description: 'Galaxy/cosmos effect with rainbow gradients and nebula-like patterns.'
  },
  {
    effect: 'rainbow',
    description: 'Glittery rainbow effect with vibrant color transitions.'
  },
  {
    effect: 'radiant',
    description: 'Cross-hatch radiant pattern with intersecting gradients.'
  },
  {
    effect: 'amazing',
    description: 'Shiny glitter effect with bright highlights and sparkles.'
  },
  {
    effect: 'gold',
    description: 'Metallic gold shimmer effect - perfect for premium cards.'
  },
  {
    effect: 'reverse',
    description: 'Reverse holographic background with subtle foil texture.'
  },
  {
    effect: 'v',
    description: 'Diagonal gradient effect with clean, modern lines.'
  },
  {
    effect: 'v-full-art',
    description: 'Diagonal gradient with texture pattern for full-art cards.'
  },
  {
    effect: 'vmax',
    description: 'Subtle gradient with pronounced texture and depth.'
  },
  {
    effect: 'vstar',
    description: 'Bright pastel effect with angular patterns.'
  },
  {
    effect: 'trainer-gallery',
    description: 'Metallic iridescent effect with smooth color transitions.'
  },
  {
    effect: 'shiny',
    description: 'Silver foil effect with metallic shine and reflections.'
  },
];

export default function EffectGallery() {
  return (
    <section id="effects" className="effects">
      <div className="container">
        <h2>Holographic Effects</h2>
        <p className="section-intro">
          Explore all 14 holographic effects available in react-holo. Each effect creates
          a unique visual experience with interactive 3D transforms.
        </p>

        <HoloCardProvider>
          <div className="effects__gallery">
            {effects.map(({ effect, description }) => (
              <EffectDemo
                key={effect}
                effect={effect}
                description={description}
              />
            ))}
          </div>
        </HoloCardProvider>
      </div>
    </section>
  );
}

