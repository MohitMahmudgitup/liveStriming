import { useContext, type JSX } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import Loader from "../../Components/Loader/Loader";

type Props = { children: JSX.Element };

export const PublicRoute = ({ children }: Props) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <Loader></Loader>
    }
    if (user) {
        return <Navigate to="/" replace />;
    }

    return children;
};
