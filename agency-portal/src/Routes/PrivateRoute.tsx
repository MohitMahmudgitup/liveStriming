import React, { type JSX } from 'react';
import { useAuth } from '../Hooks/useAuth';
import { Navigate } from 'react-router-dom';
type Props = { children: JSX.Element };

const PrivateRoute: React.ElementType = ({ children }: Props) => {
    // const { user, isAuthenticated, logout, loading } = useAuth()
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-gray-600 text-lg">Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/agency/login" replace />;
    }

    
    if (user && !['agency', 'agency-seller'].includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
};

export default PrivateRoute;