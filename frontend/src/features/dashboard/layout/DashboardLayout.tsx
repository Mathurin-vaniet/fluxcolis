import { useAuth } from "../../../hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { useUIStore } from "@/app/store/ui.store";



export const DashboardLayout = () => {
    //const [isSidebarOpen, setIsSidebarOpen] = useState(false);
   
    const { user, isLoading } = useAuth();
    
    const isSidebarOpen = useUIStore(
        (state) => state.isSidebarOpen
    );

    const closeSidebar = useUIStore(
        (state) => state.closeSidebar
    );
    
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="h-12 w-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin"></div>
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/connexion" replace />;
    }
    return (
        <div className="h-screen bg-slate-100 flex overflow-hidden">
            {/* Overlay mobile */}
            {isSidebarOpen && (
                <button
                    type="button"
                    aria-label="fermer le menu"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
                />
            )
                }

            <Sidebar />

            {/* Zone principale */}

           
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Barre du haut */}
                <Topbar
                   user={user}
                />
            
                {/* Contenu de la page active */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden">
                    < Outlet />
                </main>
            </div>
        </div>
    );
};