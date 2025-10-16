import React, { useState } from 'react';
import './ClickCounter.css';


function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h2>Counter: {count}</h2>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)} className="btn increment">Increment</button>
        <button onClick={() => setCount(count - 1)} className="btn decrement">Decrement</button>
        <button onClick={() => setCount(0)} className="btn reset">Reset</button>
      </div>
    </div>
  );
}

export default Counter;
