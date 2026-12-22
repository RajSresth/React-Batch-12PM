import { useContext } from "react";
import NameContext from "./context/NameContext";

const CompD = () => {
  const username = useContext(NameContext);
  // const {username, setUsername} = useContext(NameContext);

  return (
    <div>
      <h5>CompD</h5>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter fullname"
      />
      <h5>Username: {username}</h5>
    </div>
  );
};

export default CompD;
