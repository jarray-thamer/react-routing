import { useContext } from "react";
import { NameContext } from "../context/NameContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useContext(NameContext);
  return isLoggedIn ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
