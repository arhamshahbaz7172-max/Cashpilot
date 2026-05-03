import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft,
  ChevronRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../lib/AuthContext";
import { db } from "../../services/firebase";
import { cn } from "../../lib/utils";
import { Transaction, SavingsGoal } from "../../types";

export default function DashboardOverview() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;

    // Fetch transactions
    const txQuery = query(
      collection(db, "users", profile.uid, "transactions"),
      orderBy("date", "desc"),
      limit(10)
    );
    const unsubTx = onSnapshot(txQuery, (snapshot) => {
      setTransactions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction)));
      setLoading(false);
    });

    // Fetch goals
    const goalQuery = query(
      collection(db, "users", profile.uid, "goals"),
      limit(3)
    );
    const unsubGoal = onSnapshot(goalQuery, (snapshot) => {
      setGoals(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SavingsGoal)));
    });

    return () => {
      unsubTx();
      unsubGoal();
    };
  }, [profile]);

  // Calculate dynamic stats
  const weeklySpending = transactions
    .filter(tx => tx.type === 'expense' && (Date.now() - tx.date) < 7 * 24 * 60 * 60 * 1000)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const monthlySavings = transactions
    .filter(tx => tx.type === 'income' && (Date.now() - tx.date) < 30 * 24 * 60 * 60 * 1000)
    .reduce((acc, tx) => acc + tx.amount, 0);

  // Transform data for chart (last 7 days of transactions)
  const chartData = transactions
    .slice()
    .reverse()
    .reduce((acc: any[], tx) => {
      const date = new Date(tx.date).toLocaleDateString('en-US', { weekday: 'short' });
      const existing = acc.find(a => a.name === date);
      if (existing) {
        if (tx.type === 'expense') existing.spending += tx.amount;
      } else {
        acc.push({ name: date, spending: tx.type === 'expense' ? tx.amount : 0 });
      }
      return acc;
    }, [])
    .slice(-7);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-bold dark:text-white">Welcome back, {profile?.displayName?.split(' ')[0] || 'Pilot'}</h1>
           <p className="text-gray-500 dark:text-gray-400">Here's what's happening with your money today.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={() => navigate("/dashboard/transactions")}
             className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
           >
              <Plus className="w-5 h-5" />
              Add Transaction
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Balance" 
          amount={`${profile?.currency || '$'}${profile?.balance?.toLocaleString() || '0.00'}`} 
          trend={profile?.balance && profile.balance > 0 ? "+Active" : "Neutral"} 
          isPositive={true} 
          icon={<Wallet className="w-6 h-6 text-blue-600" />}
        />
        <StatsCard 
          title="Weekly Spending" 
          amount={`$${weeklySpending.toLocaleString()}`} 
          trend="Real-time" 
          isPositive={false} 
          icon={<TrendingDown className="w-6 h-6 text-red-500" />}
        />
        <StatsCard 
          title="Monthly Income" 
          amount={`$${monthlySavings.toLocaleString()}`} 
          trend="Real-time" 
          isPositive={true} 
          icon={<TrendingUp className="w-6 h-6 text-emerald-500" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold dark:text-white">Spending Trends</h3>
              <select className="bg-gray-50 dark:bg-gray-800 border-none rounded-xl px-4 py-2 text-sm font-semibold outline-none text-gray-600 dark:text-gray-400">
                 <option>Last 7 days</option>
              </select>
           </div>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData.length > 0 ? chartData : [{name: 'None', spending: 0}]}>
                  <defs>
                    <linearGradient id="colorSpending" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="spending" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorSpending)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Savings Goals */}
        <div className="lg:col-span-4 bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold dark:text-white">Savings Goals</h3>
              <button 
                onClick={() => navigate("/dashboard/goals")}
                className="text-blue-600 text-sm font-bold hover:underline"
              >
                View All
              </button>
           </div>
           <div className="space-y-6">
              {goals.map((goal) => (
                <GoalItem key={goal.id} title={goal.title} current={goal.currentAmount} target={goal.targetAmount} icon="🎯" color="bg-blue-600" />
              ))}
              {goals.length === 0 && (
                <div className="py-4 text-center text-gray-400 text-sm font-medium">No active goals found.</div>
              )}
           </div>
           <button 
             onClick={() => navigate("/dashboard/goals")}
             className="w-full mt-10 py-4 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl text-gray-500 hover:border-blue-600 hover:text-blue-600 transition-all font-bold flex items-center justify-center gap-2"
           >
              <Plus className="w-5 h-5" />
              New Goal
           </button>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-bold dark:text-white">Recent Transactions</h3>
           <button 
             onClick={() => navigate("/dashboard/transactions")}
             className="text-blue-600 text-sm font-bold hover:underline"
           >
             See All
           </button>
        </div>
        <div className="space-y-4">
           {loading ? (
             <div className="py-4 text-center text-gray-400 text-sm font-medium">Fetching transactions...</div>
           ) : transactions.length === 0 ? (
             <div className="py-4 text-center text-gray-400 text-sm font-medium">No transactions recorded yet.</div>
           ) : (
             transactions.map(tx => (
               <TransactionItem 
                 key={tx.id}
                 title={tx.description} 
                 category={tx.category} 
                 amount={tx.amount} 
                 date={new Date(tx.date).toLocaleDateString()} 
                 isExpense={tx.type === 'expense'} 
               />
             ))
           )}
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, amount, trend, isPositive, icon }: any) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl">
           {icon}
        </div>
        <div className={cn(
          "px-3 py-1 rounded-full text-xs font-bold",
          isPositive ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" : "bg-red-50 text-red-600 dark:bg-red-900/20"
        )}>
           {trend}
        </div>
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</p>
      <h2 className="text-3xl font-bold dark:text-white">{amount}</h2>
    </div>
  );
}

function GoalItem({ title, current, target, icon, color }: any) {
  const percentage = Math.min((current / target) * 100, 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center text-xl">
               {icon}
            </div>
            <div>
               <p className="text-sm font-bold dark:text-white leading-tight">{title}</p>
               <p className="text-xs text-gray-500 leading-tight">${current.toLocaleString()} of ${target.toLocaleString()}</p>
            </div>
         </div>
         <p className="text-xs font-bold text-blue-600">{Math.round(percentage)}%</p>
      </div>
      <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
         <motion.div 
           initial={{ width: 0 }}
           animate={{ width: `${percentage}%` }}
           transition={{ duration: 1, ease: "easeOut" }}
           className={cn("h-full rounded-full", color)} 
         />
      </div>
    </div>
  );
}

function TransactionItem({ title, category, amount, date, isExpense }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-950/50 rounded-2xl border border-transparent hover:border-gray-100 dark:hover:border-gray-800 transition-all group">
      <div className="flex items-center gap-4">
         <div className={cn(
           "p-3 rounded-xl",
           isExpense ? "bg-red-50 text-red-500 dark:bg-red-900/20" : "bg-emerald-50 text-emerald-500 dark:bg-emerald-900/20"
         )}>
            {isExpense ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
         </div>
         <div>
            <p className="font-bold dark:text-white">{title}</p>
            <p className="text-xs text-gray-500 font-medium">{category} • {date}</p>
         </div>
      </div>
      <div className="text-right">
         <p className={cn(
           "font-bold",
           isExpense ? "text-gray-900 dark:text-white" : "text-emerald-500"
         )}>
           {isExpense ? "-" : "+"}${Math.abs(amount).toFixed(2)}
         </p>
         <button className="lg:opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="w-4 h-4 text-gray-400" />
         </button>
      </div>
    </div>
  );
}

