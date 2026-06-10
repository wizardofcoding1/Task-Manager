import { Navigate } from "react-router-dom";
import Loader from "../ui/Loader.jsx";
import { useAuth } from "../../hooks/useAuth.js";

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <Loader label="Checking authentication..." fullscreen />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default PublicOnlyRoute;
