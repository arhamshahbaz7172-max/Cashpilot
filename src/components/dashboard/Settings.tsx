import React from "react";
import { User, Bell, Shield, Wallet, Globe, LogOut } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { logout } from "../../services/firebase";
import { useNavigate } from "react-router-dom";
import { cn } from "../../lib/utils";

export default function Settings() {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
     await logout();
     navigate("/");
  };

  return (
    <div className="max-w-4xl space-y-10 pb-12">
      <div>
         <h1 className="text-3xl font-bold dark:text-white">Settings</h1>
         <p className="text-gray-500 dark:text-gray-400">Manage your profile, security, and preferences.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8">
         <h3 className="text-xl font-bold mb-8 dark:text-white flex items-center gap-3">
            <User className="w-6 h-6 text-blue-600" />
            Profile Information
         </h3>
         <div className="space-y-6">
            <div className="flex items-center gap-6 pb-8 border-b border-gray-50 dark:border-gray-800">
               <img 
                 src={profile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.displayName || 'Pilot'}`} 
                 className="w-24 h-24 rounded-3xl bg-gray-100" 
               />
               <div>
                  <button className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl mb-2">Change Photo</button>
                  <p className="text-xs text-gray-500 font-medium">JPG, PNG or GIF. Max size 5MB.</p>
               </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
               <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input type="text" readOnly value={profile?.displayName || ""} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-gray-800 rounded-xl font-bold outline-none border-none dark:text-white" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input type="email" readOnly value={profile?.email || ""} className="w-full px-5 py-3.5 bg-gray-50 dark:bg-gray-800 rounded-xl font-bold outline-none border-none dark:text-white" />
               </div>
            </div>
         </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8">
         <h3 className="text-xl font-bold mb-8 dark:text-white flex items-center gap-3">
            <Globe className="w-6 h-6 text-emerald-600" />
            Preferences
         </h3>
         <div className="space-y-6">
            <div className="flex items-center justify-between">
               <div>
                  <p className="font-bold dark:text-white">Default Currency</p>
                  <p className="text-sm text-gray-500">Change how your money is displayed.</p>
               </div>
               <select className="px-4 py-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl font-bold outline-none border-none dark:text-white">
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
               </select>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-gray-50 dark:border-gray-800">
               <div>
                  <p className="font-bold dark:text-white">Dark Mode</p>
                  <p className="text-sm text-gray-500">Enable high-contrast dark interface.</p>
               </div>
               <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
               </button>
            </div>
         </div>
      </div>

      <div className="flex gap-4">
         <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl hover:bg-blue-700 transition-all">Save Changes</button>
         <button onClick={handleLogout} className="px-8 py-4 bg-red-50 text-red-600 font-bold rounded-2xl hover:bg-red-100 transition-all flex items-center gap-2">
            <LogOut className="w-5 h-5" />
            Logout
         </button>
      </div>
    </div>
  );
}
