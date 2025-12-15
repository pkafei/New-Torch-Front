import React from 'react';
import { motion } from 'framer-motion';
import { PhoneMissed, Clock, XCircle, CheckCircle2 } from 'lucide-react';

const ProblemSolution: React.FC = () => {
  return (
    <section id="solution" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cabbage mb-4">
            The Old Way vs. The TorchFront Way
          </h2>
          <p className="text-lg text-cabbage/70 max-w-2xl mx-auto">
            Most service owners spend 2 hours a day just managing logistics. We give that time back to you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {/* The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-ivory border border-tasman/50 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <XCircle size={120} />
            </div>
            <h3 className="text-2xl font-bold text-cabbage mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm">
                <XCircle size={20} />
              </span>
              The Old Way
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <PhoneMissed className="text-red-400 shrink-0" />
                <div>
                  <p className="font-semibold text-cabbage">Missing Calls on the Job</p>
                  <p className="text-sm text-cabbage/60">Phone rings while you're working. You ignore it. Competitor gets the job.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="text-red-400 shrink-0" />
                <div>
                  <p className="font-semibold text-cabbage">Chasing Invoices at Night</p>
                  <p className="text-sm text-cabbage/60">Spending your evenings sending bills and texting reminders manually.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <XCircle className="text-red-400 shrink-0" />
                <div>
                  <p className="font-semibold text-cabbage">No-Show Appointments</p>
                  <p className="text-sm text-cabbage/60">You drive 30 minutes to a job, and nobody is home.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-cabbage text-ivory relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CheckCircle2 size={120} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-cucumber text-white flex items-center justify-center text-sm">
                <CheckCircle2 size={20} />
              </span>
              With TorchFront
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-cucumber/20 flex items-center justify-center text-cucumber shrink-0 mt-0.5">
                    <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white">We Catch Every Lead</p>
                  <p className="text-sm text-ivory/60">Automated text-back and booking means you capture clients instantly.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-cucumber/20 flex items-center justify-center text-cucumber shrink-0 mt-0.5">
                    <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white">Instant Payment</p>
                  <p className="text-sm text-ivory/60">Invoices go out automatically when the job is marked done.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-cucumber/20 flex items-center justify-center text-cucumber shrink-0 mt-0.5">
                    <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white">Zero No-Shows</p>
                  <p className="text-sm text-ivory/60">Clients get automated reminders 24h and 1h before you arrive.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;