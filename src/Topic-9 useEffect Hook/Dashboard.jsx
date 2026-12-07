import { useEffect } from "react";

const Dashboard = () => {
  useEffect(() => {
    console.log("Dashboard useEffect");
  }, []);

  return <div>Dashboard Page</div>;
};

export default Dashboard;
