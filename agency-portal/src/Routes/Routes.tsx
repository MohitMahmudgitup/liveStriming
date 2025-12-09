import { createBrowserRouter } from "react-router-dom";
import LoginAgency from "../Pages/LoginAgency";
import DashboardLayout from "../Layouts/DashboardLayout";
import NotFound from "../Pages/NotFound";
import AgencyDashboard from "../Pages/AgencyDashboard";
import { PublicRoute } from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import PendingHost from "../Pages/PendingHost";
import Unauthorized from "../Pages/Unauthorized";
import IsSeller from "./IsSeller";

const router = createBrowserRouter(
    [
    {
        path: "/",
        element:
            <PrivateRoute>
                <DashboardLayout />
            </PrivateRoute>,
        children: [
            {
                index: true,
                element: <AgencyDashboard />
            },
            {
                path: 'agency/pending-requests',
                element:
                    <IsSeller>
                        <PendingHost />
                    </IsSeller>
            },
            {
                path: 'host/pending',
                element: <PendingHost />
            },
            {
                path: 'agency/approvals',
                element: <PendingHost />
            },
            {
                path: 'host/list',
                element: <PendingHost />
            },
            {
                path: 'agency/salary-report',
                element: <PendingHost />
            },
            {
                path: 'agency/recharge-history',
                element: <PendingHost />
            },

            {
                path: 'agency/profile',
                element: <PendingHost />
            },
            {
                path: 'agency/settings',
                element: <PendingHost />
            },
        ]
    },
    {
        path: '/agency/login',
        element:
            <PublicRoute>
                <LoginAgency />
            </PublicRoute>
    },
    {
        path: 'unauthorized',
        element: <Unauthorized />
    },
    {
        path: '*',
        element: <NotFound />
    }
]);

export default router;