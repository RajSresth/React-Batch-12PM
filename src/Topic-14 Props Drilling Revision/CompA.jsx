import { useState } from "react";
import CompB from "./CompB";

const CompA = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count+1)

  console.log("CompA");
  return (
    <div>
      <h2>Component-A</h2>

      <CompB count={count} handleAdd={ handleAdd } />
    </div>
  );
};

export default CompA;
