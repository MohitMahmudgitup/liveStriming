import { type ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../../Context/AuthContext";
import Loader from "../../Components/Loader/Loader";

interface AdminRouteProps {
  children: ReactNode;
}

export const PrivateRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <Loader></Loader>
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
