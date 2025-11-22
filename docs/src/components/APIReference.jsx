import React from 'react';
import CodeSnippet from './CodeSnippet';
import './APIReference.css';

export default function APIReference() {
  const propsTable = `| Prop | Type | Default | Description |
|------|------|---------|-------------|
| \`id\` | \`string\` | \`""\` | Unique identifier for the card |
| \`name\` | \`string\` | \`""\` | Name of the card (used for accessibility) |
| \`image\` | \`string\` | \`""\` | URL or path to the front image |
| \`backImage\` | \`string\` | \`""\` | URL or path to the back image |
| \`effect\` | \`string\` | \`"holo"\` | The holographic effect type |
| \`foil\` | \`string\` | \`""\` | Optional foil image URL |
| \`mask\` | \`string\` | \`""\` | Optional mask image URL |
| \`showcase\` | \`boolean\` | \`false\` | Auto-animate on load |
| \`customStyles\` | \`object\` | \`{}\` | Additional inline styles |
| \`className\` | \`string\` | \`""\` | Additional CSS classes`;

  const hooksExample = `import { useActiveCard, useOrientation } from 'react-holo';

function MyComponent() {
  const { activeCard, setActiveCard } = useActiveCard();
  const { orientation, resetBaseOrientation } = useOrientation();

  return (
    <div>
      <p>Active Card: {activeCard ? 'Yes' : 'No'}</p>
      <p>Orientation Beta: {orientation.relative.beta}</p>
    </div>
  );
}`;

  const cssVarsExample = `:root {
  --card-aspect: 0.718;          /* Card aspect ratio */
  --card-radius: 4.55% / 3.5%;  /* Border radius */
  --card-glow: hsl(175, 100%, 90%);  /* Glow color */
  --pointer-x: 50%;              /* Mouse X position */
  --pointer-y: 50%;              /* Mouse Y position */
  --card-opacity: 0;             /* Holographic effect opacity */
  --rotate-x: 0deg;              /* 3D rotation X */
  --rotate-y: 0deg;              /* 3D rotation Y */
  /* ... and many more */
}`;

  return (
    <section id="api" className="api">
      <div className="container">
        <h2>API Reference</h2>
        <p className="section-intro">
          Complete reference for all props, hooks, and customization options.
        </p>

        <div className="api__section">
          <h3>HoloCard Props</h3>
          <p>
            The <code>HoloCard</code> component accepts the following props:
          </p>
          <div className="api__table-wrapper">
            <table className="api__table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>id</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>Unique identifier for the card</td>
                </tr>
                <tr>
                  <td><code>name</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>Name of the card (used for accessibility)</td>
                </tr>
                <tr>
                  <td><code>image</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>URL or path to the front image</td>
                </tr>
                <tr>
                  <td><code>backImage</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>URL or path to the back image</td>
                </tr>
                <tr>
                  <td><code>effect</code></td>
                  <td><code>string</code></td>
                  <td><code>"holo"</code></td>
                  <td>The holographic effect type (see effects list)</td>
                </tr>
                <tr>
                  <td><code>foilMask</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>Optional foil mask image URL</td>
                </tr>
                <tr>
                  <td><code>showcase</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Auto-animate on load</td>
                </tr>
                <tr>
                  <td><code>customStyles</code></td>
                  <td><code>object</code></td>
                  <td><code>{}</code></td>
                  <td>Additional inline styles (CSS custom properties)</td>
                </tr>
                <tr>
                  <td><code>className</code></td>
                  <td><code>string</code></td>
                  <td><code>""</code></td>
                  <td>Additional CSS classes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="api__section">
          <h3>Hooks</h3>
          <p>
            react-holo provides two hooks for accessing card state and device orientation:
          </p>
          <CodeSnippet code={hooksExample} language="jsx" />

          <div className="api__hooks">
            <div className="api__hook glass">
              <h4>useActiveCard</h4>
              <p>
                Returns <code>{`{ activeCard, setActiveCard }`}</code> to access and control
                the currently active (zoomed) card.
              </p>
            </div>
            <div className="api__hook glass">
              <h4>useOrientation</h4>
              <p>
                Returns <code>{`{ orientation, resetBaseOrientation }`}</code> to access device
                orientation data for gyroscope effects on mobile devices.
              </p>
            </div>
          </div>
        </div>

        <div className="api__section">
          <h3>CSS Custom Properties</h3>
          <p>
            Customize the appearance using CSS custom properties. These can be set globally or
            passed via the <code>customStyles</code> prop.
          </p>
          <CodeSnippet code={cssVarsExample} language="css" />
        </div>
      </div>
    </section>
  );
}

