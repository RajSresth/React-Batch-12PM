import React from "react";

const Child2 = () => {
  console.log("Child2 Render");
  return <div>Child2</div>;
};

export default React.memo(Child2);
