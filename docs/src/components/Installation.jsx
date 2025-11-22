import React from 'react';
import CodeSnippet from './CodeSnippet';
import './Installation.css';

export default function Installation() {
  const npmInstall = `npm install react-holo framer-motion react react-dom`;

  const yarnInstall = `yarn add react-holo framer-motion react react-dom`;

  const pnpmInstall = `pnpm add react-holo framer-motion react react-dom`;

  return (
    <section id="installation" className="installation">
      <div className="container">
        <h2>Installation</h2>
        <p className="section-intro">
          Get started with react-holo in minutes. Install the package and its peer dependencies.
        </p>

        <div className="installation__methods">
          <div className="installation__method">
            <h3>npm</h3>
            <CodeSnippet code={npmInstall} language="bash" />
          </div>

          <div className="installation__method">
            <h3>yarn</h3>
            <CodeSnippet code={yarnInstall} language="bash" />
          </div>

          <div className="installation__method">
            <h3>pnpm</h3>
            <CodeSnippet code={pnpmInstall} language="bash" />
          </div>
        </div>

        <div className="installation__note glass">
          <h4>📦 Peer Dependencies</h4>
          <p>
            react-holo requires React 18+, React DOM 18+, and Framer Motion 10+ as peer dependencies.
            Make sure these are installed in your project.
          </p>
        </div>
      </div>
    </section>
  );
}

