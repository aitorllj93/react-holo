import React from 'react';
import CodeSnippet from './CodeSnippet';
import './Usage.css';

export default function Usage() {
  const quickStart = `import { HoloCard, HoloCardProvider } from 'react-holo';
import 'react-holo/dist/style.css';

function App() {
  return (
    <HoloCardProvider>
      <HoloCard
        id="card-1"
        name="My Card"
        image="/path/to/image.jpg"
        effect="cosmos"
      />
    </HoloCardProvider>
  );
}`;

  const basicExample = `import { HoloCard, HoloCardProvider } from 'react-holo';
import 'react-holo/dist/style.css';

function MyCards() {
  return (
    <HoloCardProvider>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        <HoloCard
          id="card-1"
          name="Card 1"
          image="/card1.jpg"
          effect="holo"
        />
        <HoloCard
          id="card-2"
          name="Card 2"
          image="/card2.jpg"
          effect="rainbow"
        />
        <HoloCard
          id="card-3"
          name="Card 3"
          image="/card3.jpg"
          effect="cosmos"
        />
      </div>
    </HoloCardProvider>
  );
}`;

  const showcaseExample = `<HoloCard
  id="showcase-card"
  name="Showcase Card"
  image="/showcase.jpg"
  effect="cosmos"
  showcase={true}
/>`;

  const customStylesExample = `<HoloCard
  id="custom-card"
  name="Custom Card"
  image="/custom.jpg"
  effect="holo"
  customStyles={{
    '--card-glow': 'rgb(255, 100, 200)',
    '--sunpillar-1': 'hsl(280, 100%, 70%)'
  }}
/>`;

  return (
    <section id="usage" className="usage">
      <div className="container">
        <h2>Usage</h2>
        <p className="section-intro">
          Start using react-holo in your React application with just a few lines of code.
        </p>

        <div className="usage__section">
          <h3>Quick Start</h3>
          <p>
            Wrap your application (or the section where you use HoloCards) with{' '}
            <code>HoloCardProvider</code> and add your first card.
          </p>
          <CodeSnippet code={quickStart} language="jsx" />
        </div>

        <div className="usage__section">
          <h3>Multiple Cards</h3>
          <p>
            Create a gallery of cards with different effects. Each card needs a unique <code>id</code>.
          </p>
          <CodeSnippet code={basicExample} language="jsx" />
        </div>

        <div className="usage__section">
          <h3>Showcase Mode</h3>
          <p>
            Enable auto-animation on load with the <code>showcase</code> prop. Perfect for hero sections.
          </p>
          <CodeSnippet code={showcaseExample} language="jsx" />
        </div>

        <div className="usage__section">
          <h3>Custom Styles</h3>
          <p>
            Customize the appearance using CSS custom properties through the <code>customStyles</code> prop.
          </p>
          <CodeSnippet code={customStylesExample} language="jsx" />
        </div>
      </div>
    </section>
  );
}

