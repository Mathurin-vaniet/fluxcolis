import Home from "@/features/landing/pages/Home"
import { TrackingPage } from "@/features/public-tracking/pages/TrackingPage"
import type { RouteObject } from "react-router-dom"

export const publicRoutes: RouteObject[] = [
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/tracking",
        element: <TrackingPage />,
    },
    {
        path: "/tracking/:trackingNumber",
        element: <TrackingPage />,
    },
];