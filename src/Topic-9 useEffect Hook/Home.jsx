import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

const Home = () => {
  const [show, setShow] = useState(false);

  const handleClick = () => setShow(!show);

  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={handleClick}>Toggle</button>
      {show ? <Dashboard /> : <Login />}
    </div>
  );
};

export default Home;
