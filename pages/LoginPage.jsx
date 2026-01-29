import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const LoginPage = ({ isLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/");
    }
  }, []);

  return (
    <div>
      <h1>This is login page</h1>
    </div>
  );
};

export default LoginPage;
