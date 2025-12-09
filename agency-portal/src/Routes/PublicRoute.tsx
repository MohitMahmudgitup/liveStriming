import {  type JSX } from "react";
import { Navigate } from "react-router";
import { useAuth } from "../Hooks/useAuth";


type Props = { children: JSX.Element };

export const PublicRoute = ({ children }: Props) => {
    const { user,loading } = useAuth();
    if (loading) {
        return <p>Loading.....</p>
    }
    console.log(user)
    if (user) {
        return <Navigate to="/" replace />;
    }

    return children;
};
