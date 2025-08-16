// src/components/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Logged in but not allowed
    return <Navigate to="/" />;
  }

  // Authorized
  return children;
};

export default PrivateRoute;





