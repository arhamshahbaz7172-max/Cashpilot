import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  History, 
  Target, 
  BarChart2, 
  Award, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  Plus
} from "lucide-react";
import { cn } from "@/src/lib/utils";

import { useAuth } from "../../lib/AuthContext";
import { logout } from "../../services/firebase";

export default function DashboardLayout() {
  const { profile } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  const navItems = [
    { title: "Overview", icon: <LayoutDashboard className="w-5 h-5" />, path: "/dashboard" },
    { title: "Transactions", icon: <History className="w-5 h-5" />, path: "/dashboard/transactions" },
    { title: "Savings Goals", icon: <Target className="w-5 h-5" />, path: "/dashboard/goals" },
    { title: "Analytics", icon: <BarChart2 className="w-5 h-5" />, path: "/dashboard/analytics" },
    { title: "Rewards", icon: <Award className="w-5 h-5" />, path: "/dashboard/rewards" },
    { title: "Settings", icon: <Settings className="w-5 h-5" />, path: "/dashboard/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex">
      {/* Sidebar Mobile Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-blue-600 text-white rounded-full shadow-2xl"
      >
        {isSidebarOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 transition-transform duration-300 transform lg:translate-x-0 lg:static lg:inset-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">C</div>
            <span className="text-2xl font-bold dark:text-white tracking-tight">CashPilot</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all",
                  location.pathname === item.path
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 dark:text-gray-400"
                )}
              >
                {item.icon}
                {item.title}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-20 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
             <div className="relative hidden sm:block max-w-md w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search transactions..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
             </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            <button 
              onClick={() => navigate("/dashboard/transactions")}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
            >
              <Plus className="w-6 h-6 text-blue-600" />
            </button>
            <button className="relative p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-3 sm:pl-6 border-l border-gray-100 dark:border-gray-800">
               <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold dark:text-white leading-tight">{profile?.displayName || 'Pilot'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{profile?.currency || '$'}{profile?.balance?.toLocaleString() || '0.00'}</p>
               </div>
               <img 
                 src={profile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.displayName || 'Pilot'}`} 
                 alt="Profile" 
                 className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-100 dark:border-gray-800"
               />
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="p-4 sm:p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
