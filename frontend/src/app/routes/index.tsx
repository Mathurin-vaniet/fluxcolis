import { useRoutes } from "react-router-dom";
import { publicRoutes } from "./public.routes";
import { authRoutes } from "./auth.routes";
import { adminRoutes } from "./admin.routes";



export const AppRoutes = () => {
    return  useRoutes([
        ...publicRoutes,
        ...authRoutes,
        ...adminRoutes
    ]);
    
       
}

    