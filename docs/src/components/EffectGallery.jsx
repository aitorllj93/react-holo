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
    effect: 'rare holo',
    description: 'Classic vertical beam holographic effect with rainbow gradients and scanlines.'
  },
  {
    effect: 'rare holo cosmos',
    description: 'Galaxy/cosmos effect with rainbow gradients and nebula-like patterns.'
  },
  {
    effect: 'rare rainbow',
    description: 'Rainbow holographic effect with vibrant color gradients.'
  },
  {
    effect: 'rare rainbow alt',
    description: 'Glittery rainbow effect with vibrant color transitions.'
  },
  {
    effect: 'radiant rare',
    description: 'Cross-hatch radiant pattern with intersecting gradients.'
  },
  {
    effect: 'amazing rare',
    description: 'Shiny glitter effect with bright highlights and sparkles.'
  },
  {
    effect: 'rare secret',
    description: 'Metallic gold shimmer effect - perfect for premium cards.'
  },
  {
    effect: 'reverse holo',
    description: 'Reverse holographic background with subtle foil texture.'
  },
  {
    effect: 'rare holo v',
    description: 'Diagonal gradient effect with clean, modern lines.'
  },
  {
    effect: 'rare ultra',
    description: 'Diagonal gradient with texture pattern for full-art cards.'
  },
  {
    effect: 'rare holo vmax',
    description: 'Subtle gradient with pronounced texture and depth.'
  },
  {
    effect: 'rare holo vstar',
    description: 'Bright pastel effect with angular patterns.'
  },
  {
    effect: 'rare shiny',
    description: 'Silver foil effect with metallic shine and reflections.'
  },
  {
    effect: 'rare shiny v',
    description: 'Shiny V card effect with enhanced metallic reflections.'
  },
  {
    effect: 'rare shiny vmax',
    description: 'Shiny VMAX card effect with premium metallic finish.'
  },
  {
    effect: 'rare swsh',
    description: 'Sword & Shield era holographic effect with unique patterns.'
  },
  {
    effect: 'trainer gallery rare holo',
    description: 'Metallic iridescent effect with smooth color transitions.'
  },
  {
    effect: 'trainer-gallery-v',
    description: 'Trainer Gallery V card effect with distinctive holographic style.'
  },
  {
    effect: 'trainer-gallery-v-max',
    description: 'Trainer Gallery VMAX card effect with enhanced visual depth.'
  },
  {
    effect: 'trainer-gallery-secret-rare',
    description: 'Trainer Gallery Secret Rare effect with premium gold accents.'
  },
];

export default function EffectGallery() {
  return (
    <section id="effects" className="effects">
      <div className="container">
        <h2>Holographic Effects</h2>
        <p className="section-intro">
          Explore all {effects.length} holographic effects available in react-holo. Each effect creates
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

