import { createContext, useState } from "react";

// 1. create store
export const CountContext = createContext();

// 2. Provide store values
const CountProvider = (props) => {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);

  return (
    <CountContext.Provider value={{ count, handleAdd }}>
      {props.children}
    </CountContext.Provider>
  );
};
export default CountProvider;
