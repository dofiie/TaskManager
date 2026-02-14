
import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuth} from "../context/AuthContext";

export default function AdminRoute()  {
    const {isAuthenticated, user} = useAuth();
    const location = useLocation();

    if (!isAuthenticated || user.role !== 'admin') {
        return <Navigate to="/login" state={{from: location}} replace />;
    }

    return <Outlet />;
}