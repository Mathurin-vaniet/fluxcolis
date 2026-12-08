import { useQuery } from "@tanstack/react-query"

import { useMe } from "./useUsers";
import { getAdminDashboard, getEmployeeStats } from "@/services/api/parcels.api";

export const useDashboard = () => {
    const { data: user } = useMe();
    const isAdmin = user?.role === "ADMIN"
    return useQuery({
        queryKey: ["dashboard-stats", isAdmin],
        queryFn: isAdmin
            ? getAdminDashboard
            : getEmployeeStats,
        enabled: !!user

    });
};