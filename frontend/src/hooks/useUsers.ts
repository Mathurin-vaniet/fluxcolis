import { getMe, getUserById, getUsers } from "@/services/api/users.api";
import { useQuery } from "@tanstack/react-query"


export const useUsers = () => {
    return useQuery({
        queryKey: ["users"],
        queryFn: getUsers,
    });
}

export const useMe = () => {
    return useQuery({
        queryKey: ["me"],
        queryFn: getMe,
        // enabled: !!localStorage.getItem("token"),
         retry: false,
    });
}

export const useUserById = (id: string) => {
    return useQuery({
        queryKey: ["user", id],
        queryFn: () => getUserById(id),
        enabled: !!id,
    });
}