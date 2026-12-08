import { BarChart3, LayoutDashboard, MessageSquare, Package, PanelLeft, Send, Settings, Users } from "lucide-react"
import Logo from "../../../components/ui/Logo"
import { NavLink } from "react-router-dom";
import { useUIStore } from "@/app/store/ui.store";



// interface SidebarProps {
//      user: User;
//     isOpen: boolean;
//     setIsOpen: (open: boolean) => void;
// }

export const Sidebar = () => {
    const isSidebarOpen = useUIStore(
        (state) => state.isSidebarOpen
    );

    const toggleSidebar = useUIStore(
        (state) => state.toggleSidebar
    );

    const closeSidebar = useUIStore(
        (state) => state.closeSidebar);

    const menuItems = [
        {label: "Tableau de bord", path: "/dashboard", icon: LayoutDashboard},
        {label: "Colis", path: "/dashboard/colis", icon: Package},
        {label: "Expéditions", path: "/dashboard/expeditions", icon: Send},
        {label: "Destinataires", path: "/dashboard/destinataires", icon: Users},
        {label: "Réclamations", path: "/dashboard/reclamations", icon: MessageSquare},
        {label: "Rapports", path: "/dashboard/rapports", icon: BarChart3},
        {label: "Paramètres", path: "/dashboard/settings", icon: Settings},
    ]
    return (
        <aside
            className={`bg-white border-r border-slate-100 h-screen flex flex-col transition-all duration-300 shrink-0 
                ${isSidebarOpen
                ? "transition-x-0 w-64"
                : "transition-x-all lg:w-20 lg:translate-x-0"
            }`}>

            <div className="h-20 flex items-center justify-between p-5 border-b border-slate-50">
                <div className={`flex items-center gap-2.5 transition-opacity
                     ${!isSidebarOpen && "opacity-0 w-0 overflow-hidden"
                    
                    }`}>
                    
                    <span className="text-base text-slate-900 tracking-tight">
                         <Logo />
                   </span>
                </div>

                <button
                    type="button"
                    onClick={toggleSidebar}
                    aria-label="ouvrir ou reduire le menu"
                    aria-expanded={isSidebarOpen}
                    className="p-2 rounded-xl hover:bg-slate-50 text-slate-400 cursor-pointer"
                >
                    <PanelLeft size={18}/>
                </button>
            </div>
            
            {/* Liste de nanigation */}
            <nav>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end
                            onClick={() => {
                                if(window.matchMedia("(max-width: 1024px)").matches) { 
                                   closeSidebar();
                                }
                            }}
                            className={
                                ({ isActive }) =>
                                     `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold  text-xs xl:text-sm
                        ${isActive
                                    ? "bg-blue-50 text-blue-600"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-600"
                                    }
                        `}
                        >
                            <Icon size={18} className="shrink-0" />
                            
                            <span className={`transition-all duration-200 
                                ${
                                !isSidebarOpen && "opacity-0 w-0 overflow-hidden"
                                }`}>
                                {item.label}
                            </span>
                        </NavLink>
                    )
                })}
            </nav>
        </aside>
    )
}