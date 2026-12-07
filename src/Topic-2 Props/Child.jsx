// ? flag = {element: {fullname}}
const Child = (props) => {
  const { fullname } = props.element;

  return (
    <div>
      <h2>Fullname: {fullname}</h2>
    </div>
  );
};

export default Child;

// const Child = (props) => {

//   return (
//     <div>
//       <h2>Fullname: {props.element}</h2>
//     </div>
//   );
// };

// export default Child;

/**
 * ! default props
 * ! flag level destructuring
const Child = ({ age=1, fullname="user", city="pune"}) => {
     
    return <div>
        <h3>Fullname: {fullname}</h3>
        <h3>Age: {age}</h3>
        <h3>City: {city}</h3>
    </div>
};

export default Child;
*/
