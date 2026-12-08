import React from "react";

const Card = ({element}) => {
  return (
    <div className="card">
      <div className="profile">
        <img src={element.images[0]} alt="" />
      </div>
      <div>{element.title}</div>
      <div>{element.price}</div>
    </div>
  );
};

export default Card;
