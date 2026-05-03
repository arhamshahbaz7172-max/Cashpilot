import React from "react";
import { Award, Zap, Star, Shield, Trophy, Flame } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export default function Rewards() {
  const { profile } = useAuth();

  const achievements = [
    { title: "Penny Pincher", desc: "Save your first $1,000", icon: <Shield className="w-8 h-8" />, unlocked: (profile?.balance || 0) >= 1000 },
    { title: "Daily Pilot", desc: "Maintain a 7-day streak", icon: <Flame className="w-8 h-8" />, unlocked: (profile?.streak || 0) >= 7 },
    { title: "Goal Getter", desc: "Reach your first savings goal", icon: <Trophy className="w-8 h-8" />, unlocked: false },
    { title: "Smart Spender", desc: "Categorize 50 transactions", icon: <Zap className="w-8 h-8" />, unlocked: true },
    { title: "Cash Master", desc: "Reach $10,000 in balance", icon: <Star className="w-8 h-8" />, unlocked: (profile?.balance || 0) >= 10000 },
    { title: "Investment Pro", desc: "Join CashPilot Premium", icon: <Award className="w-8 h-8" />, unlocked: false },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
           <h1 className="text-3xl font-bold dark:text-white">Pilot Rewards</h1>
           <p className="text-gray-500 dark:text-gray-400">Earn coins and unlock achievements as you build wealth.</p>
        </div>
        <div className="flex items-center gap-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 px-6 py-3 rounded-2xl shadow-sm">
           <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center text-amber-500">
              <Star className="fill-current" />
           </div>
           <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Coins</p>
              <p className="text-xl font-bold dark:text-white">{profile?.coins || 0}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "p-8 rounded-[2.5rem] border transition-all flex flex-col items-center text-center",
              item.unlocked 
                ? "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-md"
                : "bg-gray-50/50 dark:bg-gray-950/50 border-transparent opacity-60 grayscale"
            )}
          >
             <div className={cn(
               "w-20 h-20 rounded-3xl mb-6 flex items-center justify-center",
               item.unlocked ? "bg-blue-600 text-white shadow-xl shadow-blue-600/30" : "bg-gray-100 dark:bg-gray-800 text-gray-400"
             )}>
                {item.icon}
             </div>
             <h3 className="text-xl font-bold mb-2 dark:text-white">{item.title}</h3>
             <p className="text-gray-500 text-sm font-medium">{item.desc}</p>
             <div className="mt-6">
                {item.unlocked ? (
                  <span className="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 text-xs font-bold uppercase tracking-wider rounded-full">Unlocked</span>
                ) : (
                  <span className="px-4 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-400 text-xs font-bold uppercase tracking-wider rounded-full">Locked</span>
                )}
             </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-12 rounded-[3rem] text-white text-center relative overflow-hidden">
         <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Coming Soon: CashShop</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">Soon you'll be able to spend your Pilot Coins on exclusive items, partner discounts, and community badges!</p>
            <button disabled className="px-8 py-4 bg-white/20 backdrop-blur-md rounded-2xl font-bold text-white/50 cursor-not-allowed">Stay Tuned</button>
         </div>
         <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mt-32 blur-3xl" />
      </div>
    </div>
  );
}
