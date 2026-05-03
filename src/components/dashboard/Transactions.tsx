import React, { useState, useEffect } from "react";
import { Plus, Search, Filter, ArrowUpRight, ArrowDownLeft, Trash2 } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { db, handleFirestoreError, OperationType } from "../../services/firebase";
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc, updateDoc, increment } from "firebase/firestore";
import { Transaction } from "../../types";
import { cn } from "../../lib/utils";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../../constants";

export default function Transactions() {
  const { profile } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;
    const q = query(
      collection(db, "users", profile.uid, "transactions"),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Transaction));
      setTransactions(txs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `users/${profile.uid}/transactions`);
    });

    return () => unsubscribe();
  }, [profile]);

  const handleDelete = async (id: string, amount: number, type: 'income' | 'expense') => {
    if (!profile) return;
    try {
      await deleteDoc(doc(db, "users", profile.uid, "transactions", id));
      // Revert balance
      const balanceAdj = type === 'income' ? -amount : amount;
      await updateDoc(doc(db, "users", profile.uid), {
        balance: increment(balanceAdj)
      });
    } catch (e) {
      console.error("Delete failed", e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Transactions</h1>
          <p className="text-gray-500 dark:text-gray-400">Total of {transactions.length} records found.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add Record
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
             <input type="text" placeholder="Search by description..." className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 rounded-xl outline-none" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 dark:border-gray-700 rounded-xl text-sm font-semibold">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-[10px] uppercase font-bold text-gray-500 tracking-widest border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-8 py-4">Transaction</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4 text-right">Amount</th>
                <th className="px-8 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {loading ? (
                <tr>
                   <td colSpan={5} className="px-8 py-12 text-center text-gray-400">Loading your history...</td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                   <td colSpan={5} className="px-8 py-12 text-center text-gray-400">No transactions yet. Start your journey!</td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "p-2.5 rounded-xl",
                          tx.type === 'expense' ? "bg-red-50 text-red-500 dark:bg-red-900/20" : "bg-emerald-50 text-emerald-500 dark:bg-emerald-900/20"
                        )}>
                          {tx.type === 'expense' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <span className="font-bold dark:text-white">{tx.description}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400">{tx.category}</td>
                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(tx.date).toLocaleDateString()}
                    </td>
                    <td className={cn(
                      "px-8 py-5 text-right font-bold",
                      tx.type === 'expense' ? "text-gray-900 dark:text-white" : "text-emerald-500"
                    )}>
                      {tx.type === 'expense' ? "-" : "+"}${tx.amount.toFixed(2)}
                    </td>
                    <td className="px-8 py-5 text-right">
                       <button 
                         onClick={() => handleDelete(tx.id, tx.amount, tx.type)}
                         className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

function AddTransactionModal({ onClose }: { onClose: () => void }) {
  const { profile } = useAuth();
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSubmitting(true);
    try {
      const numAmount = parseFloat(amount);
      const txData: Omit<Transaction, 'id'> = {
        userId: profile.uid,
        amount: numAmount,
        type,
        category,
        description,
        date: Date.now()
      };
      
      await addDoc(collection(db, "users", profile.uid, "transactions"), txData);
      
      // Update User Balance
      const balanceAdj = type === 'income' ? numAmount : -numAmount;
      await updateDoc(doc(db, "users", profile.uid), {
        balance: increment(balanceAdj)
      });

      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
       <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">New Transaction</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
             <div className="flex p-1 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                <button 
                  type="button"
                  onClick={() => { setType('expense'); setCategory(EXPENSE_CATEGORIES[0]); }}
                  className={cn("flex-1 py-2.5 rounded-xl font-bold transition-all", type === 'expense' ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white" : "text-gray-400")}
                >
                  Expense
                </button>
                <button 
                  type="button"
                  onClick={() => { setType('income'); setCategory(INCOME_CATEGORIES[0]); }}
                  className={cn("flex-1 py-2.5 rounded-xl font-bold transition-all", type === 'income' ? "bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white" : "text-gray-400")}
                >
                  Income
                </button>
             </div>

             <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Amount</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">$</span>
                   <input 
                     type="number" 
                     required
                     step="0.01"
                     value={amount}
                     onChange={(e) => setAmount(e.target.value)}
                     className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl text-xl font-bold outline-none ring-offset-0 focus:ring-2 focus:ring-blue-500"
                     placeholder="0.00"
                   />
                </div>
             </div>

             <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {(type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
             </div>

             <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Description</label>
                <input 
                  type="text" 
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="What was this for?"
                />
             </div>

             <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 font-bold rounded-2xl hover:bg-gray-200 transition-all dark:text-white"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="flex-2 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save Transaction"}
                </button>
             </div>
          </form>
       </div>
    </div>
  );
}
