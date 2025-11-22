import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <h3>react-holo</h3>
            <p>
              A React component library for creating stunning holographic card effects
              with 3D transforms and smooth animations.
            </p>
          </div>
          <div className="footer__section">
            <h4>Links</h4>
            <ul>
              <li>
                <a href="https://github.com/aitorllamas/react-holo" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.npmjs.com/package/react-holo" target="_blank" rel="noopener noreferrer">
                  npm
                </a>
              </li>
              <li>
                <a href="#installation">Documentation</a>
              </li>
            </ul>
          </div>
          <div className="footer__section">
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="https://github.com/aitorllamas/react-holo/issues" target="_blank" rel="noopener noreferrer">
                  Report Issues
                </a>
              </li>
              <li>
                <a href="https://github.com/aitorllamas/react-holo/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">
                  License
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>
            Made with <span className="footer__heart">❤️</span> by the react-holo team
          </p>
          <p className="footer__credit">
            Based on original work by{' '}
            <a href="https://github.com/simeydotme" target="_blank" rel="noopener noreferrer">
              @simeydotme
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

