import { useState, useEffect } from "react";
import "./product.css";
import Card from "./Card";

const Product = () => {
  const [response, setResponse] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const res = await fetch("https://dummyjson.com/products");
      console.log("res:", res);

      const data = await res.json();
      console.log("data:", data);

      setResponse(data.products);
    };

    getProducts();
  }, []);

  return response.length === 0 ? (
    <h1>Loading Products...</h1>
  ) : (
    <div className="container">
      {response.map((element) => (
        <Card element={element} />
      ))}
    </div>
  );
};

export default Product;
