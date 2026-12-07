import { useState } from "react";

const Counter1 = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  console.log("Counter1");

  return (
    <div>
      <h2>Counter1: {count}</h2>
      <button onClick={handleIncrement}>Add counter1</button>
    </div>
  );
};

export default Counter1;
