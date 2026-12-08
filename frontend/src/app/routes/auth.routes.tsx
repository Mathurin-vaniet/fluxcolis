import { LoginPage } from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import type { RouteObject } from "react-router-dom";

export const authRoutes: RouteObject[] = [
    {
        path: "/connexion",
        element: <LoginPage />,
    },
    {
        path: "/inscription",
        element: <RegisterPage />,
    }
];