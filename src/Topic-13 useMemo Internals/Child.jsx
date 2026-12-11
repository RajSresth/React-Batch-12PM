import React from "react";

const Child = ({ val }) => {
  console.log("Child");
  return <div>Child - {val}</div>;
};

export default React.memo(Child);
