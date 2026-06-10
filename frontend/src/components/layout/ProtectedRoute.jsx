import { Navigate, useLocation } from "react-router-dom";
import Loader from "../ui/Loader.jsx";
import { useAuth } from "../../hooks/useAuth.js";

function ProtectedRoute({ children }) {
  const location = useLocation();
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <Loader label="Restoring your session..." fullscreen />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
