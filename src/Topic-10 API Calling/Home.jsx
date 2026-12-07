import { useState, useEffect } from "react";

const Home = () => {
  const [response, setResponse] = useState([]);

  useEffect(() => {
    const getTodos = async () => {
      const res = await fetch("https://dummyjson.com/todos");
      const data = await res.json();
      console.log("data:", data);
      setResponse(data.todos);
    };

    getTodos();
  }, []);

  if (response.length === 0) return <h1>Loading Todos...</h1>;

  const handleClick = () => {};
  const handleEdit = () => {};

  return (
    <div className="todo__container">
      {response.map((element) => (
        <div className="todo">
          <div className="todo-content">
            <input type="checkbox" />
            <h4> {element.todo}</h4>
          </div>
          <div className="btns">
            <button onClick={handleEdit}>Edit</button>
            <button onClick={handleClick}>Complete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
