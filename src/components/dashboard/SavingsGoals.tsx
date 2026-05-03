import React, { useState, useEffect } from "react";
import { Plus, Target, Trash2, Edit2, Wallet } from "lucide-react";
import { useAuth } from "../../lib/AuthContext";
import { db } from "../../services/firebase";
import { collection, query, onSnapshot, addDoc, deleteDoc, doc, updateDoc, increment } from "firebase/firestore";
import { SavingsGoal } from "../../types";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export default function SavingsGoals() {
  const { profile } = useAuth();
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [activeGoal, setActiveGoal] = useState<SavingsGoal | null>(null);

  useEffect(() => {
    if (!profile) return;
    const q = query(collection(db, "users", profile.uid, "goals"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setGoals(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SavingsGoal)));
    });
    return () => unsubscribe();
  }, [profile]);

  const handleDelete = async (id: string) => {
    if (!profile) return;
    try {
      await deleteDoc(doc(db, "users", profile.uid, "goals", id));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Savings Goals</h1>
          <p className="text-gray-500 dark:text-gray-400">Plan for your future, one goal at a time.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Create Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {goals.map((goal) => (
          <div key={goal.id} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-2xl">
                      🎯
                   </div>
                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setActiveGoal(goal)}
                        className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg h-fit text-blue-600"
                      >
                         <Wallet className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(goal.id)}
                        className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg h-fit text-red-500"
                      >
                         <Trash2 className="w-4 h-4" />
                      </button>
                   </div>
                </div>
                <h3 className="text-xl font-bold dark:text-white mb-2">{goal.title}</h3>
                <div className="flex justify-between text-sm font-bold mb-4">
                   <span className="text-blue-600">${goal.currentAmount.toLocaleString()}</span>
                   <span className="text-gray-400">of ${goal.targetAmount.toLocaleString()}</span>
                </div>
                
                <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-6">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)}%` }}
                     className="h-full bg-blue-600 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                   />
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                   <span>{Math.round((goal.currentAmount / goal.targetAmount) * 100)}% Complete</span>
                   <span>{goal.currentAmount >= goal.targetAmount ? "Achieved!" : "Keep going!"}</span>
                </div>
             </div>
             {/* Decorative pattern */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
          </div>
        ))}

        {goals.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-[2.5rem]">
             <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
             <p className="text-gray-400 font-bold">No savings goals yet. <br />What are you dreaming of?</p>
          </div>
        )}
      </div>

      {showModal && <GoalModal onClose={() => setShowModal(false)} />}
      {activeGoal && <ContributionModal goal={activeGoal} onClose={() => setActiveGoal(null)} />}
    </div>
  );
}

function GoalModal({ onClose }: { onClose: () => void }) {
  const { profile } = useAuth();
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "users", profile.uid, "goals"), {
        userId: profile.uid,
        title,
        targetAmount: parseFloat(target),
        currentAmount: 0,
        createdAt: Date.now()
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
       <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl">
          <h2 className="text-2xl font-bold mb-8 dark:text-white">Create New Goal</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
             <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">What is it for?</label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Gaming PC, Vacation"
                />
             </div>
             <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Target Amount</label>
                <div className="relative">
                   <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">$</span>
                   <input 
                     type="number" 
                     required
                     value={target}
                     onChange={(e) => setTarget(e.target.value)}
                     className="w-full pl-12 pr-6 py-4 bg-gray-50 dark:bg-gray-800 border-none rounded-2xl text-xl font-bold outline-none focus:ring-2 focus:ring-blue-500"
                     placeholder="0.00"
                   />
                </div>
             </div>
             <div className="flex gap-4 pt-4">
                <button type="button" onClick={onClose} className="flex-1 py-4 bg-gray-100 dark:bg-gray-800 font-bold rounded-2xl dark:text-white">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-2 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 disabled:opacity-50">
                  {submitting ? "Creating..." : "Save Goal"}
                </button>
             </div>
          </form>
       </div>
    </div>
  );
}

function ContributionModal({ goal, onClose }: { goal: SavingsGoal, onClose: () => void }) {
  const { profile } = useAuth();
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSubmitting(true);
    try {
      const numAmount = parseFloat(amount);
      await updateDoc(doc(db, "users", profile.uid, "goals", goal.id), {
        currentAmount: increment(numAmount)
      });
      // Optionally deduct from balance
      await updateDoc(doc(db, "users", profile.uid), {
        balance: increment(-numAmount)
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
       <div className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-[2.5rem] p-10 shadow-2xl">
          <h2 className="text-xl font-bold mb-4 dark:text-white">Add Savings</h2>
          <p className="text-gray-500 mb-6 font-medium">Contributing to: <span className="text-blue-600">{goal.title}</span></p>
          <form className="space-y-6" onSubmit={handleSubmit}>
             <div>
                <input 
                  type="number" 
                  autoFocus
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-6 py-8 bg-gray-50 dark:bg-gray-800 border-none rounded-3xl text-4xl font-bold text-center outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.00"
                />
                <p className="text-center text-xs text-gray-400 mt-4 uppercase font-bold tracking-widest">Amount to transfer</p>
             </div>
             <div className="flex gap-4">
                <button type="button" onClick={onClose} className="flex-1 py-4 font-bold text-gray-400">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-2 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 disabled:opacity-50">
                   Deposit
                </button>
             </div>
          </form>
       </div>
    </div>
  );
}
