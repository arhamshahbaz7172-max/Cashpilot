import { motion } from "motion/react";
import { ArrowRight, Shield, BarChart3, Target, Zap, Star } from "lucide-react";
import { cn } from "@/src/lib/utils";

export const Hero = ({ onGetStarted, onViewDemo }: { onGetStarted: () => void, onViewDemo: () => void }) => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden bg-white dark:bg-black">
      <div className="container px-4 mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full dark:bg-blue-900/20 dark:text-blue-400">
            Smart Money Management
          </span>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-gray-900 md:text-7xl dark:text-white">
            Take Control of Your Money <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              with CashPilot
            </span>
          </h1>
          <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-600 dark:text-gray-400 md:text-xl">
            Track spending, grow savings, and reach your goals faster with the
            smart money app built for the next generation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 text-lg font-bold text-white bg-blue-600 rounded-2xl hover:bg-blue-700 transition-all flex items-center gap-2 group w-full sm:w-auto"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onViewDemo}
              className="px-8 py-4 text-lg font-bold text-gray-900 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-all w-full sm:w-auto dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
            >
              View Demo
            </button>
          </div>
        </motion.div>

        {/* Hero Image Mockup Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl bg-white dark:bg-gray-900">
            <div className="aspect-[16/9] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
              <div className="p-8 w-full h-full flex items-center justify-center">
                 {/* Visual Representation of Dashboard */}
                 <div className="grid grid-cols-12 gap-4 w-full max-w-4xl">
                    <div className="col-span-8 space-y-4">
                       <div className="h-48 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                             <div>
                                <p className="text-gray-500 text-sm">Total Balance</p>
                                <h2 className="text-3xl font-bold">$12,450.80</h2>
                             </div>
                             <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                                <BarChart3 className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                             </div>
                          </div>
                          <div className="h-20 bg-gray-50 dark:bg-gray-900/50 rounded-xl mt-4" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="h-32 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700" />
                          <div className="h-32 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700" />
                       </div>
                    </div>
                    <div className="col-span-4 space-y-4">
                       <div className="h-full bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                          <p className="text-gray-500 text-sm mb-4">Savings Goals</p>
                          <div className="space-y-4">
                            {[1, 2, 3].map(i => (
                               <div key={i} className="space-y-2">
                                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                     <div className="h-full bg-blue-600 rounded-full" style={{ width: `${30 * i}%` }} />
                                  </div>
                                  <div className="h-4 w-20 bg-gray-50 dark:bg-gray-900 rounded" />
                               </div>
                            ))}
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
          {/* Decorative gradients */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400 rounded-full blur-[100px] opacity-20" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-400 rounded-full blur-[100px] opacity-20" />
        </motion.div>
      </div>
    </section>
  );
};

export const TrustSection = () => {
  const trusts = [
    { icon: <Shield className="w-6 h-6" />, text: "Secure & Private" },
    { icon: <BarChart3 className="w-6 h-6" />, text: "Smart Analytics" },
    { icon: <Target className="w-6 h-6" />, text: "Goal Focused" },
    { icon: <Zap className="w-6 h-6" />, text: "Easy to Use" },
  ];

  return (
    <div className="py-12 bg-gray-50 dark:bg-gray-950 border-y border-gray-100 dark:border-gray-900">
      <div className="container px-4 mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {trusts.map((trust, index) => (
            <div key={index} className="flex items-center gap-3 text-gray-500 dark:text-gray-400 font-medium">
              <div className="text-blue-600 dark:text-blue-400">{trust.icon}</div>
              {trust.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Features = () => {
  const features = [
    {
      title: "Expense Tracking",
      description: "Automatically categorize and track every cent you spend.",
      icon: <BarChart3 className="w-10 h-10 text-blue-600" />,
      delay: 0.1
    },
    {
      title: "Savings Goals",
      description: "Save for what matters most with personalized goal setting.",
      icon: <Target className="w-10 h-10 text-indigo-600" />,
      delay: 0.2
    },
    {
      title: "Analytics Charts",
      description: "Visual insights into your financial health and habits.",
      icon: <Zap className="w-10 h-10 text-amber-600" />,
      delay: 0.3
    },
    {
      title: "Rewards & Streaks",
      description: "Get rewarded for building better financial habits daily.",
      icon: <Star className="w-10 h-10 text-emerald-600" />,
      delay: 0.4
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-black">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4 dark:text-white">Built for Your Financial Freedom</h2>
          <p className="text-gray-600 dark:text-gray-400">Powerful features designed to help you understand where your money goes and how to grow it.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: feature.delay }}
              className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 hover:shadow-xl transition-all border border-gray-100 dark:border-gray-800"
            >
              <div className="mb-6 p-3 bg-white dark:bg-gray-800 w-fit rounded-2xl shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
