import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import ErrorBoundary from "@/components/error-page/ErrorBoundary";
import ErrorPage from "@/components/error-page/ErrorPage";
import LayoutSkeleton from "@/components/skeleton/LayoutSkeleton";

const Login = lazy(() => import("@/pages/login/Login"));
const Layout = lazy(() => import("@/layout/Layout"));
const Dashboard = lazy(() => import("@/pages/dashboard/Dashboard"));
const UserManagement = lazy(() => import("@/pages/user-management/UserManagement"));

export const routers = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/",
        element: (
            <ErrorBoundary>
                <Suspense fallback={<LayoutSkeleton />}>
                    <Layout />
                </Suspense>
            </ErrorBoundary>
        ),
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Dashboard />
            },
            {
                path: "user-management",
                element: <UserManagement />
            },
            { path: "*", element: <ErrorPage /> },
        ],
    },
]);