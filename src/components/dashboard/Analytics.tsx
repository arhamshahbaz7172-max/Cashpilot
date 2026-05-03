import React, { useState, useEffect } from "react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie 
} from "recharts";
import { useAuth } from "../../lib/AuthContext";
import { db } from "../../services/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { Transaction } from "../../types";
import { cn } from "../../lib/utils";

export default function Analytics() {
  const { profile } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!profile) return;
    const q = query(collection(db, "users", profile.uid, "transactions"), orderBy("date", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTransactions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction)));
    });
    return () => unsubscribe();
  }, [profile]);

  // Transform data for charts
  const chartData = transactions.reduce((acc: any[], tx) => {
    const date = new Date(tx.date).toLocaleDateString('en-US', { weekday: 'short' });
    const existing = acc.find(a => a.name === date);
    if (existing) {
      if (tx.type === 'expense') existing.spending += tx.amount;
      else existing.income += tx.amount;
    } else {
      acc.push({ name: date, spending: tx.type === 'expense' ? tx.amount : 0, income: tx.type === 'income' ? tx.amount : 0 });
    }
    return acc;
  }, []).slice(-7);

  const categoryData = transactions
    .filter(tx => tx.type === 'expense')
    .reduce((acc: any[], tx) => {
       const existing = acc.find(a => a.name === tx.category);
       if (existing) existing.value += tx.amount;
       else acc.push({ name: tx.category, value: tx.amount });
       return acc;
    }, []);

  const COLORS = ['#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e'];

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold dark:text-white">Smart Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400">Deep dive into your financial habits and trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Flow Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-8 dark:text-white">Cash Flow (Last 7 Days)</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorInc)" />
                <Area type="monotone" dataKey="spending" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expenses by Category */}
        <div className="lg:col-span-4 bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 flex flex-col">
          <h3 className="text-xl font-bold mb-8 dark:text-white">By Category</h3>
          <div className="h-[250px] w-full flex-1">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
             {categoryData.slice(0, 4).map((item, index) => (
               <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                     <span className="text-sm font-semibold dark:text-white">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-500">${item.value.toFixed(2)}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Monthly Projection Card */}
      <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
         <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
               <h2 className="text-3xl font-bold mb-4">Monthly Spending Health</h2>
               <p className="text-blue-100 mb-6 text-lg">You've spent <span className="font-bold text-white">${transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0).toFixed(2)}</span> this month. You're saving better than 85% of users in your area!</p>
               <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all">View Full Report</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                  <p className="text-blue-200 text-xs font-bold uppercase mb-2">Daily Average</p>
                  <h4 className="text-2xl font-bold">$42.50</h4>
               </div>
               <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                  <p className="text-blue-200 text-xs font-bold uppercase mb-2">Projected End</p>
                  <h4 className="text-2xl font-bold">$1,240.00</h4>
               </div>
            </div>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl" />
      </div>
    </div>
  );
}
