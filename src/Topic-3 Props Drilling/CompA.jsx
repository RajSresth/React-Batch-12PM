import CompB from "./CompB";

const CompA = () => {
  let user = "Raj";

  return (
    <div>
      <h1>Comp A</h1>
      <CompB user={user} />
    </div>
  );
};

export default CompA;
