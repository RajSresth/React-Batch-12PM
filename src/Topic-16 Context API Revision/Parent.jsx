import React from "react";
import Child from "./Child";
import ProductContext from "./context/ProductContext";

const Parent = () => {
  const obj = {
    id: 101,
    name: "Iphone 18 pro max",
    image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-18-pro-finish-select-202609-6-9inch-glacier_FMT_WHH?wid=1280&hei=492&fmt=p-jpg&qlt=80&.v=ODB3TEdtbk8ybkd3clM3dWVML3VCYTBPcjFUQzN2eEEzbTlaeVZmVmk4TTdzK3pjaGNPMUNVb2FyeGNwUlBWKzczQVFDTXJEUXNjYnVEc0lIRnBTNW1TMFRmWmtRdTBHQlhFcGIzZUhKekJuNDBzcjA0aG5jQUJ1UTI2VzJJR1lqMUhPOU1UM0VYY3dEQVErQnhnRG93&traceId=1",
    price: 179900,
  };

  return (
    <div>
      <h2>Parent Component</h2>

      <ProductContext.Provider value={obj}>
        <Child />
      </ProductContext.Provider>
    </div>
  );
};

export default Parent;
