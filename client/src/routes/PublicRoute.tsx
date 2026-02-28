import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const PublicRoute = () => {
    const {isAuthenticated, checkingAuth} = useAuthStore();
    if(checkingAuth) return null;

    if(isAuthenticated) {
        return <Navigate to="/" replace />
    }

  return <Outlet />;
};

export default PublicRoute;
