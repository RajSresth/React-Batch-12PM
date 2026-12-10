import React from "react";

const Child1 = ({obj}) => {
  console.log("Child1 Render");
  return <div>Child1 - {obj.fullname}</div>;
};

export default React.memo(Child1);
