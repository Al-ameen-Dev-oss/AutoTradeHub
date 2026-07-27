import { Navigate } from "react-router-dom";

function ProtectedRoute({
  children,
  adminOnly = false,
}) {

  const storedUser = localStorage.getItem("currentuser");

  const currentUser = storedUser
    ? JSON.parse(storedUser)
    : null;

  // User not logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Admin Route Protection
  if (
    adminOnly &&
    currentUser.role !== "admin"
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;