/**
 * TASK 5: Advanced Counter with Custom Hooks and Context
 *
 * Create a complete counter system with multiple components and hooks:
 *
 * 1. Custom Hook `useCounter`:
 *    - Manages count state with min/max bounds
 *    - Returns: { count, increment, decrement, reset, setCount }
 *    - Should prevent going below min or above max
 *    - Should accept initialValue, min, max, step as parameters
 *    - Use useReducer instead of useState
 *
 * 2. Context `CounterContext`:
 *    - Provides counter state to child components
 *    - Should include theme: 'light' | 'dark'
 *    - Should include history: number[] (last 10 values)
 *
 * 3. Components:
 *    - `CounterProvider`: Context provider with initial configuration
 *    - `CounterDisplay`: Shows current count with animated transitions
 *    - `CounterControls`: Increment/decrement buttons with keyboard support
 *    - `CounterHistory`: Shows history of last values
 *    - `Counter`: Main component that combines all above
 *
 * Advanced Requirements:
 * - Use useReducer with proper action types
 * - Implement proper Context pattern with TypeScript
 * - Add keyboard navigation (Arrow keys, Space, Enter)
 * - Use useCallback and useMemo for optimization
 * - Implement custom hooks composition
 * - Add proper error boundaries
 */

import React from "react";

// TODO: Implement the Counter component here
export const Counter: React.FC = () => {
  // TODO: Add state management here

  // TODO: Add click handler here (properly typed)

  return (
    <div>
      {/* TODO: Add your JSX here */}
      <p>Replace this with count display</p>
      <button>Replace this with increment button</button>
    </div>
  );
};
