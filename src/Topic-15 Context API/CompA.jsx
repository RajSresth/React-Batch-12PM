import { useState } from "react";
import CompB from "./CompB";
import NameContext from "./context/NameContext";

const CompA = () => {
  const username = "Virat Kohli";
  // const [username, setUsername] = useState("");

  return (
    <div>
      <h2>
        CompA: <span style={{ color: "red" }}>{username}</span>
      </h2>

      <NameContext.Provider value={username}>
        {/* <NameContext.Provider value={{username, setUsername}}> */}
        <CompB />
      </NameContext.Provider>
    </div>
  );
};

export default CompA;
