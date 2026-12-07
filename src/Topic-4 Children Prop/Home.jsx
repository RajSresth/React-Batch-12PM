import React from "react";
import Card from "./Card";

const Home = () => {
  return (
    <div>
      <Card fullname="Narendra Modi" isMarried={true}>
        <h2>Learning React</h2>
        <p>Like Share and Subscribe</p>
      </Card>
    </div>
  );
};

export default Home;
