import { useState } from "react";
import { Hero, TrustSection, Features } from "@/src/components/LandingUI";
import { Testimonials, CTASection, Footer } from "@/src/components/LandingUIFooter";
import { useNavigate } from "react-router-dom";
import { X, LayoutDashboard, Target, BarChart2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Landing() {
  const navigate = useNavigate();
  const [showDemo, setShowDemo] = useState(false);

  const handleGetStarted = () => {
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-900">
        <div className="container px-4 mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
            <span className="text-xl font-bold dark:text-white">CashPilot</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-400">
             <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
             <a href="#testimonials" className="hover:text-blue-600 transition-colors">Testimonials</a>
             <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate("/auth")}
              className="text-sm font-bold text-gray-900 dark:text-white px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
            >
              Log In
            </button>
            <button 
              onClick={() => navigate("/auth")}
              className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <Hero onGetStarted={handleGetStarted} onViewDemo={() => setShowDemo(true)} />
      <TrustSection />
      <div id="features">
        <Features />
      </div>
      <div id="testimonials">
         <Testimonials />
      </div>
      <CTASection onGetStarted={handleGetStarted} />
      <Footer />

      <AnimatePresence>
        {showDemo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowDemo(false)}
               className="fixed inset-0 bg-black/60 backdrop-blur-md"
             />
             <motion.div
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-5xl bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800"
             >
                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-600 text-white rounded-lg">
                        <LayoutDashboard className="w-5 h-5" />
                      </div>
                      <span className="font-bold dark:text-white uppercase tracking-widest text-xs">Pilot Dashboard Preview</span>
                   </div>
                   <button 
                     onClick={() => setShowDemo(false)}
                     className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
                   >
                     <X className="w-5 h-5 dark:text-white" />
                   </button>
                </div>
                <div className="p-8 aspect-video overflow-auto bg-gray-50 dark:bg-black/50">
                   <div className="grid grid-cols-12 gap-6">
                      <div className="col-span-8 space-y-6">
                         <div className="h-48 bg-white dark:bg-gray-900 rounded-[2rem] shadow-lg p-8 border border-gray-100 dark:border-gray-800">
                            <p className="text-gray-400 text-sm font-bold uppercase mb-2">Total Balance</p>
                            <h2 className="text-4xl font-bold dark:text-white">$12,450.80</h2>
                            <div className="h-10 bg-blue-50 dark:bg-blue-900/10 rounded-xl mt-6 flex items-center px-4">
                               <p className="text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">+12.5% from last month</p>
                            </div>
                         </div>
                         <div className="h-80 bg-white dark:bg-gray-900 rounded-[2rem] shadow-lg p-8 border border-gray-100 dark:border-gray-800">
                            <div className="flex justify-between items-center mb-6">
                               <h4 className="font-bold dark:text-white">Spending Analytics</h4>
                               <BarChart2 className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="flex items-end gap-3 h-40">
                               {[60, 40, 80, 50, 90, 70, 45].map((h, i) => (
                                 <div key={i} className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-t-xl relative overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-blue-600" style={{ height: `${h}%` }} />
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>
                      <div className="col-span-4 space-y-6">
                         <div className="h-full bg-white dark:bg-gray-900 rounded-[2rem] shadow-lg p-8 border border-gray-100 dark:border-gray-800">
                            <h4 className="font-bold dark:text-white mb-6 flex items-center gap-2">
                               <Target className="w-4 h-4 text-orange-500" />
                               Savings View
                            </h4>
                            <div className="space-y-6">
                               {[
                                 { name: "iPhone 16", current: 800, target: 1200, color: "bg-blue-600" },
                                 { name: "Euro Trip", current: 2400, target: 5000, color: "bg-indigo-600" },
                                 { name: "Gaming PC", current: 1500, target: 1500, color: "bg-emerald-500" }
                               ].map((g, i) => (
                                 <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-xs font-bold">
                                       <span className="dark:text-white">{g.name}</span>
                                       <span className="text-gray-400">${g.current}</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-50 dark:bg-gray-800 rounded-full">
                                       <div className={cn("h-full rounded-full", g.color)} style={{ width: `${(g.current / g.target) * 100}%` }} />
                                    </div>
                                 </div>
                               ))}
                            </div>
                            <button className="w-full mt-12 py-4 bg-gray-50 dark:bg-gray-800 rounded-2xl font-bold dark:text-white text-sm hover:bg-blue-600 hover:text-white transition-all">
                               Start Your Session
                            </button>
                         </div>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
