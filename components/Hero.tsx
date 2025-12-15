import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-tasman/30 -z-10 rounded-bl-[100px] hidden md:block" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cucumber/10 -z-10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 bg-white border border-tasman px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <CalendarCheck size={16} className="text-cucumber" />
            <span className="text-sm font-semibold text-cabbage/80 tracking-wide uppercase">
              For Service Businesses
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-cabbage leading-[1.1] mb-6">
            You Work the Job. <br />
            <span className="text-cucumber">We Book the Next.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-cabbage/80 mb-8 max-w-lg leading-relaxed">
            Stop losing thousands in missed calls while you're on a ladder or under a sink. We automate your scheduling, payments, and reviews.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#pricing"
              className="bg-cabbage text-ivory px-8 py-4 rounded-lg font-bold text-lg hover:bg-cucumber hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Start Growing Today
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#solution"
              className="px-8 py-4 rounded-lg font-semibold text-cabbage border-2 border-cabbage/10 hover:border-cabbage hover:bg-white transition-all duration-300 flex items-center justify-center"
            >
              How it Works
            </a>
          </div>
          
          <div className="mt-10 flex items-center gap-4 text-sm text-cabbage/60">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-ivory bg-tasman overflow-hidden">
                   <img src={`https://picsum.photos/id/${100 + i}/100/100`} alt="User" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p>Trusted by 500+ local pros</p>
          </div>
        </motion.div>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
             {/* Use a placeholder that looks like a service job site or dashboard */}
            <img 
              src="https://res.cloudinary.com/dncb2k7md/image/upload/v1765771355/light-installation_e2d0aj.png" 
              alt="Service Professional Working" 
              className="w-full h-full object-cover"
            />
            {/* Floating Notification Card Animation */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border-l-4 border-cucumber"
            >
              <div className="flex items-start gap-4">
                <div className="bg-cucumber/20 p-2 rounded-full text-cucumber">
                   <CalendarCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-cabbage">New Job Booked!</h4>
                  <p className="text-sm text-cabbage/70">Automatic scheduler just booked "Indoor Light Installation" for Tuesday at 9 AM.</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Pattern */}
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cabbage/10 rounded-2xl -z-10 translate-x-4 translate-y-4" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;