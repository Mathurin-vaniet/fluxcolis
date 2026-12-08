import type { RouteObject } from "react-router-dom";
import { PrivateRoute } from "./Protected.routes";
import { DashboardLayout } from "@/features/dashboard/layout/DashboardLayout";
import { OverviewPage } from "@/features/dashboard/pages/OverviewPage";
import { ParcelDetailsPage } from "@/features/parcels/components/ParcelDetailsPage";
import { ShipmentsPage } from "@/features/dashboard/pages/ShipmentsPage";
import { ParcelPage } from "@/features/dashboard/pages/ParcelPage";
import { ConsigneesPage } from "@/features/dashboard/pages/ConsigneesPage";
import { ClaimsPage } from "@/features/dashboard/pages/ClaimsPage";
import { RapportsPage } from "@/features/dashboard/pages/RapportsPage";
import { SettingPage } from "@/features/dashboard/pages/SettingPage";


export const adminRoutes: RouteObject[] = [
    {
        element: <PrivateRoute />,
        children: [
            {
                element: <DashboardLayout />,
                children: [
                    {
                        path: "/dashboard",
                        children: [
                            {
                                index: true,
                                element: <OverviewPage />,
                            },
                            {
                                path: "colis",
                                element: <ParcelPage />,
                            },
                            {
                                path: "colis/:id",
                                element: <ParcelDetailsPage />,
                            },
                            {
                                path: "expeditions",
                                element: <ShipmentsPage />,
                            },
                            {
                                path: "destinataires",
                                element: <ConsigneesPage />,
                            },
                            {
                                path: "reclamations",
                                element: <ClaimsPage />
                            },
                            {
                                path: "rapports",
                                element: <RapportsPage />
                            },
                            {
                                path: "settings",
                                element: <SettingPage />
                            },
                        ],
                    },
                ],
            },
            {
                path: "/parcels/:id",
                element: <ParcelDetailsPage />,
            }
        ],
    },
];