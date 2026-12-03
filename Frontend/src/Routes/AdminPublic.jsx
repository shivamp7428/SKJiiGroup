import { Navigate } from "react-router-dom";

const AdminPublicRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (token) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children;
};

export default AdminPublicRoute;
