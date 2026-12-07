const Demo = (props) => {
 
    const {fullname, age, city} = props;

  return (
    <div>
      <h1>Demo Component</h1>
      <h3>Fullname: {fullname}</h3>
      <h3>Age: {age}</h3>
      <h3>City: {city}</h3>
    </div>
  );
};

export default Demo;
