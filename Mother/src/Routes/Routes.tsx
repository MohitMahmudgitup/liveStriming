import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import App from "../App";
import AdminHome from "../Page/AdminHome";
import UserManagement from "../Page/UserManagement";
import UserDetails from "../Page/UserDetails";
import NotFoundPage from "../Page/NotFoundPage";
import Login from "../Components/Auth/Login";
import { PublicRoute } from "./PrivetRoutes/PublicRoute";
import AddSuperAdmin from "../Page/AddSuperAdmin";
import Unauthorized from "../Page/Unauthorized";
import AgenciesManagement from "../Page/AgenciesManagement";
import { PrivateRoute } from "./PrivetRoutes/PrivateRoute";
import GiftManagement from "../Page/GiftManagement/GiftManagement";
import AdminMain from "../Page/AdminManagement/Main";
import Main from "../Page/imojiManagement/Main";
import ManageFrameForm from "../Page/Frame/ManageFrameForm";
import CoinMain from "../Page/Coin/CoinMain";

const GameControll = lazy(() => import("../Page/GameControll"));
const AddUserForm = lazy(() => import("../Components/Form/AddUserForm"));

const router = createBrowserRouter([
    {
        path: "/",
        element:
            <PrivateRoute>
                <App />
            </PrivateRoute>
        ,
        children: [
            {
                index: true,
                element: <AdminHome />
            },
            {
                path: 'admin/user',
                element: <UserManagement />
            },
            {
                path: 'admin/user/details/:userId',
                element: <UserDetails />
            },
            {
                path: 'admin/superadmin/add',
                element: <AddSuperAdmin />
            },
            {
                path: 'admin/game/controll',
                element: <GameControll />
            },
            {
                path: 'admin/add/admin/users',
                element: <AddUserForm />
            },
            {
                path: 'admin/agencies',
                element: <AgenciesManagement />
            },
            {
                path: 'admin/gift/management',
                element: <GiftManagement />
            },
            {
                path: 'admin/admin/list',
                element: <AdminMain />
            },
            {
                path: 'admin/emoji/management',
                element: <Main />
            },
            {
                path: 'admin/manage/frame',
                element: <ManageFrameForm />
            },
            {
                path: 'admin/coin/generation',
                element: <CoinMain />
            },
        ]
    },
    {
        path: 'login',
        element:
            <PublicRoute>
                < Login />
            </PublicRoute>
    },
    {
        path: 'unauthorized',
        element: <Unauthorized />
    },
    {
        path: '*',
        Component: NotFoundPage
    }
]);

export default router;