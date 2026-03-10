// Greeting.tsx
// -----------------------------------------------------------------------------
// A presentational + interactive component that:
// - Accepts an optional initial name via props
// - Lets the user edit the name via an input field
// - Displays a live-updating personalized greeting
// -----------------------------------------------------------------------------

import React, { useState } from 'react';

// Props are now optional — we provide a default inside the component
interface GreetingProps {
  /** Optional initial name to pre-fill the input (defaults to "Friend") */
  initialName?: string;
}

/**
 * Editable Greeting component
 * Allows the user to type and change the name in real-time.
 */
const Greeting = ({ initialName = 'Friend' }: GreetingProps) => {
  // Local state to hold the current name — starts with prop or default
  const [name, setName] = useState<string>(initialName);

  // Handler for input changes — updates state on every keystroke
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  return (
    <div style={{ margin: '1.5rem 0' }}>
      {/* Input field for editing the name */}
      <label htmlFor="name-input" style={{ display: 'block', marginBottom: '0.5rem' }}>
        Enter your name:
      </label>
      <input
        id="name-input"
        type="text"
        value={name}                  // Controlled input: value comes from state
        onChange={handleNameChange}   // Updates state → causes re-render
        placeholder="Type your name..."
        style={{
          padding: '0.6rem',
          fontSize: '1.1rem',
          width: '250px',
          borderRadius: '6px',
          border: '1px solid #bdc3c7',
        }}
      />

      {/* Live greeting that updates instantly */}
      <p style={{ fontSize: '1.4rem', marginTop: '1rem', fontWeight: 'bold' }}>
        Hello, {name.trim() || 'stranger'}!
      </p>
    </div>
  );
};

export default Greeting;