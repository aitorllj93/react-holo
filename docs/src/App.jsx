import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Installation from './components/Installation';
import Usage from './components/Usage';
import APIReference from './components/APIReference';
import EffectGallery from './components/EffectGallery';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Installation />
        <Usage />
        <APIReference />
        <EffectGallery />
      </main>
      <Footer />
    </>
  );
}

export default App;

