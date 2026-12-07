import { useState } from "react";

const Counter2 = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => setCount(count + 1);

  console.log("Counter2");
  return (
    <div>
      <h2>Counter2: {count}</h2>
      <button onClick={handleClick}>Add count2</button>
    </div>
  );
};

export default Counter2;
