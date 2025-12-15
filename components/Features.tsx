import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, BellRing, Receipt, Star } from 'lucide-react';

const featureList = [
  {
    icon: CalendarDays,
    title: "Automated Scheduler",
    description: "When someone calls or texts, our system books the job for you. Syncs with your Google Calendar instantly so you never double book.",
    delay: 0.1
  },
  {
    icon: BellRing,
    title: "Appointment Reminders",
    description: "Eliminate costly no-shows. Our system sends SMS and Email confirmations and reminders automatically to your customers.",
    delay: 0.2
  },
  {
    icon: Receipt,
    title: "Auto-Send Invoices",
    description: "Stop chasing payments. As soon as you finish the job, the invoice is sent. Secure payment links get you paid faster.",
    delay: 0.3
  },
  {
    icon: Star,
    title: "Review Requests",
    description: "Build your reputation on autopilot. Happy customers automatically get a friendly text asking for a 5-star Google review.",
    delay: 0.4
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-cucumber font-bold tracking-widest uppercase text-sm">Everything You Need</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-cabbage mt-3">
            Run Your Business on Autopilot
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureList.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: feature.delay }}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-tasman group"
            >
              <div className="w-14 h-14 bg-tasman/30 rounded-lg flex items-center justify-center text-cabbage mb-6 group-hover:bg-cucumber group-hover:text-white transition-colors duration-300">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-cabbage mb-3">{feature.title}</h3>
              <p className="text-cabbage/70 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;