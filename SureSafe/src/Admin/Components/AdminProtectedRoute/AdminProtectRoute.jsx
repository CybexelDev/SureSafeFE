import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const isLoggedIn = !!localStorage.getItem("adminToken");

  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;