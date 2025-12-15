import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-cabbage relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-cucumber/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-ivory/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Pitch */}
          <div className="text-ivory">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              One Simple Plan. <br />
              <span className="text-cucumber">Unlimited Growth.</span>
            </h2>
            <p className="text-lg text-ivory/80 mb-8 max-w-md">
              No complicated tiers. No hidden fees. Just one powerful system designed to fill your calendar and get you paid.
            </p>
            
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-cucumber font-bold text-xl">1</div>
                    <div>
                        <h4 className="font-bold text-lg">We Build Everything</h4>
                        <p className="text-sm text-ivory/60">Complete done-for-you setup. We configure your calendar, payments, and messages.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-cucumber font-bold text-xl">2</div>
                    <div>
                        <h4 className="font-bold text-lg">Never Miss A Call</h4>
                        <p className="text-sm text-ivory/60">We book all calls 24/7 so you can focus on delivering great service.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-cucumber font-bold text-xl">3</div>
                    <div>
                        <h4 className="font-bold text-lg">You Start Growing</h4>
                        <p className="text-sm text-ivory/60">Turn on the system and watch missed calls turn into revenue.</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Right Side: Pricing Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-ivory rounded-3xl p-8 md:p-12 shadow-2xl relative"
          >
            <div className="absolute -top-4 -right-4 bg-cucumber text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg transform rotate-6">
                Great Value
            </div>
            
            <h3 className="text-2xl font-bold text-cabbage mb-2">Never Miss A Job System</h3>
            <p className="text-cabbage/60 mb-6">Complete automation suite for pros.</p>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-bold text-cabbage">$399</span>
              <span className="text-lg text-cabbage/60">/month</span>
            </div>
            <p className="text-sm text-cabbage/50 mb-8">+$1000 one-time setup fee</p>

            <div className="space-y-4 mb-10">
                {[
                    "Automated Scheduler",
                    "SMS & Email Appointment Reminders",
                    "Automatic Invoicing",
                    "5-Star Review Requests",
                    "Missed-Call Text Back",
                    "Dedicated Support Manager"
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-cabbage">
                        <div className="w-5 h-5 rounded-full bg-cucumber text-white flex items-center justify-center shrink-0">
                            <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="font-medium">{item}</span>
                    </div>
                ))}
            </div>

            <a 
                href="https://buy.stripe.com/cNi9ASfwY8bE0h7bE32wU0M"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-cabbage text-ivory py-4 rounded-xl font-bold text-lg hover:bg-cucumber transition-colors shadow-lg hover:shadow-xl block text-center"
            >
                Get Started Now
            </a>
            <p className="text-xs text-center text-cabbage/40 mt-4">
                No long-term contracts. Pause or cancel anytime.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;