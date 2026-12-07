import { useEffect } from "react";

const Login = () => {
  useEffect(() => {
    console.log("Login useEffect");
  }, []);

  return <div>Login Page</div>;
};

export default Login;
