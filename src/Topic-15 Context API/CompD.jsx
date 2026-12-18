import { useContext } from "react";
import { CountContext } from "./context/CountContext";

const CompD = () => {
  const { count, handleAdd } = useContext(CountContext);

  console.log("CompD");
  return (
    <div>
      <h5>Component-D</h5>
      <h5>Count: {count}</h5>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default CompD;
