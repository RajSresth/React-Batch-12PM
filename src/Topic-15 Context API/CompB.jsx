import React from "react";
import CompC from "./CompC";

const CompB = () => {
  console.log("CompB");
  return (
    <div>
      <h3>Component-B</h3>
      <CompC />
    </div>
  );
};

export default CompB;
