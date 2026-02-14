import React from 'react';
import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuth} from "../context/AuthContext";


//Navigate is used to redirect the user to the login page if they are not authenticated,
//Outlet is placeholder where the nested protected routes will render
//useLocation gives you the current url location

export default function ProtectedRoute()  {
    const {isAuthenticated} = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{from: location}} replace />;
    }

    return <Outlet />;
};

