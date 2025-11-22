import React, { useState, useEffect } from 'react';
import './Navigation.css';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'installation', label: 'Installation' },
    { id: 'usage', label: 'Usage' },
    { id: 'api', label: 'API' },
    { id: 'effects', label: 'Effects' },
  ];

  return (
    <nav className={`navigation ${scrolled ? 'navigation--scrolled' : ''}`}>
      <div className="navigation__container">
        <div className="navigation__brand" onClick={() => scrollToSection('hero')}>
          <span className="navigation__logo">✨</span>
          <span className="navigation__title">react-holo</span>
        </div>
        <ul className={`navigation__menu ${mobileMenuOpen ? 'navigation__menu--open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className="navigation__link"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/aitorllamas/react-holo"
              target="_blank"
              rel="noopener noreferrer"
              className="navigation__link navigation__link--github"
            >
              GitHub
            </a>
          </li>
        </ul>
        <button
          className="navigation__toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

