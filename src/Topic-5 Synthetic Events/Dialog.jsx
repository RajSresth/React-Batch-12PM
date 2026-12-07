import React from "react";

const Dialog = () => {

    const showDialog = () => {
        console.log("Clicked show button")
    }
  return (
    <div>
      <h1>Dialog Component</h1>

      <button 
      onClick={() => alert("Clicked...!")}>
        Click
      </button>

      <button onClick={showDialog}>
        Show
      </button>
    </div>
  );
};

export default Dialog;
