import React from "react";
import CompB from "./CompB";

const CompA = () => {
  console.log("CompA");
  return (
    <div>
      <h2>Component-A</h2>
      <CompB />
    </div>
  );
};

export default CompA;
