// Counter.tsx
// -----------------------------------------------------------------------------
// A stateful class component that demonstrates:
// - TypeScript typing for props and state
// - Class fields syntax (modern alternative to constructor + bind)
// - Safe state updates using functional form of setState
// - Basic event handling in React
//
// Note: In 2025–2026 many teams prefer function components + useState/useReducer,
// but class components are still common in legacy code & certain patterns.
// -----------------------------------------------------------------------------

import React, { Component } from 'react';

// Props interface – currently empty, but ready for future extensions
// (e.g. initialCount, stepSize, onChange callback, etc.)
interface CounterProps {
  // initialCount?: number;
}

/**
 * Shape of the internal component state.
 * We only track a single numeric counter here.
 */
interface CounterState {
  count: number;
}

/**
 * Counter component (class-based)
 * Allows the user to increment a number by clicking a button.
 * Demonstrates typed class component with arrow-function method.
 */
class Counter extends Component<CounterProps, CounterState> {
  // Initialize state using class field syntax (no constructor needed)
  // This is cleaner and avoids manual this binding in most cases.
  state: CounterState = {
    count: 0,
  };

  /**
   * Increments the counter by 1.
   * Uses the functional form of setState to guarantee correct updates
   * even when multiple increments happen quickly (batched updates).
   */
  increment = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        {/* Display current count value */}
        <p>Count: {this.state.count}</p>

        {/* Button triggers increment method on click */}
        <button onClick={this.increment}>Increment</button>

        {/* Optional: helpful comment inside JSX – must be wrapped in {} */}
        {/* You could also add a decrement button here later */}
      </div>
    );
  }
}

export default Counter;