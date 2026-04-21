import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading...</p>;
  }

  return user?.role === "admin" ? children : <Navigate to="/dashboard" replace />;
}

export default AdminRoute;

