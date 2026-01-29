import { Navigate } from "react-router-dom";

const AdminDashboard = ({ role }) => {
  if (role !== "admin") {
    return <Navigate to="/" />;
  }
  return (
    <div>
      <h1>This is admin Page</h1>
    </div>
  );
};

export default AdminDashboard;
