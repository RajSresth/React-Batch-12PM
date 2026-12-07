import { useState, useRef } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current = countRef.current + 1;
  };

  console.log("Counter Component");

  return (
    <div>
      <div>
        <h2>Count(state): {count}</h2>
        <button onClick={() => setCount(count + 1)}>Add</button>
      </div>
      <div>
        <h2>Count(Ref): {countRef.current}</h2>
        <button onClick={handleClick}>Add</button>
      </div>
    </div>
  );
};

export default Counter;
