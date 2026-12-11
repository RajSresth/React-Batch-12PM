import React, { useState, useMemo, useCallback } from "react";
import "./home.css";
import Child from "./Child";

const Home = () => {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const heavyCalculation = useCallback((n) => {
    for (let i = 0; i < 10000000; i++) {}

    for (let i = 0; i < 10000000; i++) {}

    for (let i = 0; i < 10000000; i++) {}
  }, []);

  const memoizedVal = useMemo(() => {
    const val = search ? heavyCalculation(Number(search)) : "";
    return val;
  }, [search]);

  console.log("Parent");

  return (
    <div className="container">
      <div className="counter">
        <h3>Count: {count}</h3>
        <button onClick={() => setCount(count + 1)}>Add</button>
      </div>

      <div className="search_container">
        <input
          type="text"
          placeholder="Enter any Number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <p>
          Search Text: <span>{search}</span>
        </p>
        <p>
          value: <span>{memoizedVal}</span>
        </p>
      </div>

      <div className="childs">
        <Child val={memoizedVal} />
      </div>
    </div>
  );
};

export default Home;

// ! Web Workers and Service Workers
