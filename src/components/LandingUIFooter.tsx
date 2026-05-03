import { motion } from "motion/react";
import { Star } from "lucide-react";

export const Testimonials = () => {
  const reviews = [
    {
      name: "Alex Rivers",
      role: "Digital Entrepreneur",
      text: "CashPilot helped me save my first $10k. The interface is stunning and the insights are actually actionable.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    {
      name: "Sarah Chen",
      role: "Graduate Student",
      text: "I used to be afraid of my bank account. Now I love tracking my goals and earning streak rewards!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    {
      name: "Jameson K.",
      role: "Tech Lead",
      text: "The best fintech UI I've ever used. Clean, fast, and does exactly what it promises without the clutter.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="container px-4 mx-auto text-center">
        <h2 className="text-3xl font-bold mb-16 dark:text-white">Loved by Thousands</h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800"
            >
              <div className="flex gap-1 mb-4 text-amber-400">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="mb-6 text-gray-700 dark:text-gray-300 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full bg-gray-100" />
                <div>
                  <p className="font-bold dark:text-white text-sm">{review.name}</p>
                  <p className="text-gray-500 text-xs">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTASection = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <section className="py-24">
      <div className="container px-4 mx-auto">
        <div className="relative p-12 md:p-20 bg-blue-600 rounded-[3rem] overflow-hidden text-center text-white">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Building Smarter Money Habits Today</h2>
            <p className="text-xl text-blue-100 mb-10">Join 50,000+ users who are already pilots of their own financial journey.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl w-full sm:w-auto"
              >
                Create Free Account
              </button>
              <button
                onClick={onGetStarted}
                className="px-10 py-5 bg-blue-500 text-white font-bold rounded-2xl hover:bg-blue-400 transition-all border border-blue-400 w-full sm:w-auto"
              >
                Continue with Google
              </button>
            </div>
          </div>
          {/* Decorative ornaments */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl -ml-32 -mb-32" />
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-16 bg-white dark:bg-black border-t border-gray-100 dark:border-gray-900">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">C</div>
              <span className="text-xl font-bold dark:text-white">CashPilot</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
              The smart money app built for the next generation of financial success.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 dark:text-white">Product</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
               <li>Features</li>
               <li>Analytics</li>
               <li>Rewards</li>
               <li>Pricing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 dark:text-white">Company</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
               <li>About</li>
               <li>Privacy</li>
               <li>Terms</li>
               <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 dark:text-white">Connect</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400 text-sm">
               <li>Twitter</li>
               <li>Instagram</li>
               <li>LinkedIn</li>
               <li>Discord</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
           <p>© 2026 CashPilot Inc. All rights reserved.</p>
           <div className="flex gap-8">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
           </div>
        </div>
      </div>
    </footer>
  );
};
