import Child from "./Child";

const Parent = () => {
  const users = [
    {
      id: 101,
      fullname: "Raj",
      age: 20,
      city: "Noida",
    },
    {
      id: 102,
      fullname: "Harsh",
      age: 25,
      city: "Delhi",
    },
    {
      id: 103,
      fullname: "Sarvesh",
      age: 22,
      city: "Jaunpur",
    },
  ];

  return (
    <div id="parent">
      <h2>Parent Component</h2>
      {users.map((element) => (
        <Child key={element.id} element={element} />
      ))}
    </div>
  );
};

export default Parent;
