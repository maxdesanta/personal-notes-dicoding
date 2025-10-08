import React from 'react';
import { useLocation, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext'

export default function ProtectedRoute() {
    const { authUser, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return <h2>Loading...</h2>;
    }

    if (authUser) {
        return <Outlet />;
    }


    return <Navigate to="/login" state={{ from: location }} replace />;
}
