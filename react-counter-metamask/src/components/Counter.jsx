import React, { useState } from "react";
import "../components/Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2>Counter</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button onClick={decrement} className="conter-button decrement">
          Decrement
        </button>

        <button onClick={reset} className="counter-button rest">
          Reset
        </button>

        <button onClick={increment} className="conter-button increment">
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
