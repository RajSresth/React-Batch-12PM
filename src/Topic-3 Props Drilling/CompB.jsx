import CompC from "./CompC";

// props = { user: "Raj"}
const CompB = (props) => {
  return (
    <div>
      <h2>Comp B</h2>
      <CompC user={props.user} />
    </div>
  );
};

export default CompB;
