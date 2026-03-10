// App.tsx
// -----------------------------------------------------------------------------
// Root component of the application.
// Composes Greeting and Counter with basic layout and styling.
// -----------------------------------------------------------------------------

import React from 'react';
import Greeting from './Components/Greeting';   // adjust path if needed (e.g. ./components/Greeting)
import Counter from './Components/Counter';

import './App.css';   // ← Import the styles

/**
 * Main App component
 * Renders greeting and counter examples with clean, centered layout
 */
const App = () => {
  return (
    <div className="App">
      <header>
        <h1>React + TypeScript Demo</h1>
        <p>Simple checkpoint showcasing typed components</p>
      </header>

      <main>
        {/* Greeting section */}
        <section>
          <h2>1. Greeting Component (now editable!)</h2>
          <Greeting initialName="Khadidja" />
          <p>Try changing the name prop to see it update!</p>
        </section>

        <hr />

        {/* Counter section */}
        <section>
          <h2>2. Counter Component (Class + State)</h2>
          <Counter />
          <p>Click the button to see state updates in action</p>
        </section>
      </main>

      <footer>
        <p>Checkpoint — React & TypeScript • Algiers • March 2026</p>
      </footer>
    </div>
  );
};

export default App;