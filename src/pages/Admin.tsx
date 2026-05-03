import { useState } from "react";
import { 
  Users, 
  UserX, 
  ShieldCheck, 
  TrendingUp, 
  Mail, 
  Search, 
  MoreVertical,
  ArrowUpRight,
  Filter
} from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-black font-sans flex overflow-hidden">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col h-screen">
        <div className="p-8">
           <div className="flex items-center gap-2 mb-10">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
              <span className="text-xl font-bold dark:text-white">Pilot Admin</span>
           </div>
           
           <nav className="space-y-1">
              <AdminNavItem 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')} 
                icon={<TrendingUp className="w-4 h-4" />} 
                label="Analytics" 
              />
              <AdminNavItem 
                active={activeTab === 'users'} 
                onClick={() => setActiveTab('users')} 
                icon={<Users className="w-4 h-4" />} 
                label="Manage Users" 
              />
              <AdminNavItem 
                active={activeTab === 'announcements'} 
                onClick={() => setActiveTab('announcements')} 
                icon={<Mail className="w-4 h-4" />} 
                label="Announcements" 
              />
              <AdminNavItem 
                active={activeTab === 'security'} 
                onClick={() => setActiveTab('security')} 
                icon={<ShieldCheck className="w-4 h-4" />} 
                label="Security Logs" 
              />
           </nav>
        </div>

        <div className="mt-auto p-8 border-t border-gray-100 dark:border-gray-800">
           <div className="flex items-center gap-3">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" className="w-8 h-8 rounded-full bg-gray-100" />
              <div>
                 <p className="text-sm font-bold dark:text-white">Admin Master</p>
                 <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">System Owner</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Admin Main Content */}
      <main className="flex-1 overflow-auto bg-gray-50 dark:bg-black">
        <header className="h-20 px-10 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-gray-50/80 dark:bg-black/80 backdrop-blur-md z-20">
           <h2 className="text-xl font-bold dark:text-white capitalize">{activeTab}</h2>
           <div className="flex items-center gap-4">
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                 <input 
                   type="text" 
                   placeholder="Global search..." 
                   className="pl-10 pr-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                 />
              </div>
           </div>
        </header>

        <div className="p-10">
           {activeTab === 'users' ? <UserManagement /> : <div className="text-gray-400 italic">Content for {activeTab} is loading...</div>}
        </div>
      </main>
    </div>
  );
}

function AdminNavItem({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
        active 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
          : "text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function UserManagement() {
  const users = [
    { name: "Alex Rivers", email: "alex@example.com", role: "User", status: "Active", joined: "2 days ago" },
    { name: "Sarah Chen", email: "sarah@example.com", role: "Moderator", status: "Active", joined: "1 week ago" },
    { name: "Unknown Pilot", email: "sus@example.com", role: "User", status: "Suspended", joined: "3 days ago" },
    { name: "Jameson K.", email: "jk@example.com", role: "User", status: "Active", joined: "5 days ago" },
  ];

  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <AdminStatCard title="Total Users" value="1,240" grow="+14%" />
          <AdminStatCard title="Active Pilots" value="892" grow="+8%" />
          <AdminStatCard title="New Signups" value="+48" grow="Today" />
          <AdminStatCard title="Total Volume" value="$2.4M" grow="+22%" />
       </div>

       <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
             <h3 className="font-bold dark:text-white">System Users</h3>
             <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs font-bold hover:bg-gray-100 transition-all">
                <Filter className="w-3 h-3" />
                Filter
             </button>
          </div>
          <table className="w-full text-left">
             <thead className="bg-gray-50 dark:bg-gray-800/50 text-[10px] uppercase tracking-widest font-bold text-gray-500 border-b border-gray-100 dark:border-gray-800">
                <tr>
                   <th className="px-6 py-4">User</th>
                   <th className="px-6 py-4">Role</th>
                   <th className="px-6 py-4">Status</th>
                   <th className="px-6 py-4">Joined</th>
                   <th className="px-6 py-4 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {users.map((user, i) => (
                   <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
                               {user.name.charAt(0)}
                            </div>
                            <div>
                               <p className="text-sm font-bold dark:text-white leading-tight">{user.name}</p>
                               <p className="text-xs text-gray-400 leading-tight">{user.email}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-6 py-4">
                         <span className={cn(
                           "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                           user.role === 'Moderator' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20" : "bg-gray-100 text-gray-600 dark:bg-gray-800"
                         )}>
                            {user.role}
                         </span>
                      </td>
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-2">
                            <div className={cn("w-1.5 h-1.5 rounded-full", user.status === 'Active' ? "bg-emerald-500" : "bg-red-500")} />
                            <span className="text-xs font-medium dark:text-gray-300">{user.status}</span>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500 font-medium">{user.joined}</td>
                      <td className="px-6 py-4 text-right">
                         <button className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                            <MoreVertical className="w-4 h-4" />
                         </button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>
    </div>
  );
}

function AdminStatCard({ title, value, grow }: any) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800">
       <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{title}</p>
       <div className="flex items-end justify-between">
          <h4 className="text-2xl font-bold dark:text-white">{value}</h4>
          <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
             <ArrowUpRight className="w-3 h-3" />
             {grow}
          </div>
       </div>
    </div>
  );
}
