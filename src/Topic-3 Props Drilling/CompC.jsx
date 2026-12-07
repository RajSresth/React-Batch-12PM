import CompD from "./CompD";

// props = { user: "Raj" }
const CompC = (props) => {
  return (
    <div>
      <h3>Comp C</h3>
      <CompD user={props.user} />
    </div>
  );
};

export default CompC;

/**
 * CompD = { user: "Raj"}
 */
