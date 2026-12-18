import React from "react";
import CompD from "./CompD";
import CountProvider from "./context/CountContext";

const CompC = () => {
  console.log("CompC");
  return (
    <div>
      <h4>Component-C</h4>
      <CountProvider>
        <CompD />
      </CountProvider>
    </div>
  );
};

export default CompC;
