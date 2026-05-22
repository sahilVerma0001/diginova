"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight, DollarSign, Clock } from "lucide-react";
import Link from "next/link";

export default function RoiCalculator() {
  const [hourlyRate, setHourlyRate] = useState(50);
  const [hoursSpent, setHoursSpent] = useState(15);

  const weeklyLost = hourlyRate * hoursSpent;
  const monthlyLost = weeklyLost * 4;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                // The Real Cost of DIY
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-3xl md:text-4xl font-bold theme-text mb-6 leading-tight"
            >
              How much money are you <span className="text-gradient">burning</span> doing admin work?
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="theme-text-secondary mb-8 text-lg leading-relaxed"
            >
              Every hour you spend in your inbox or wrestling with your website is an hour you aren't closing deals, building products, or growing your business. Let's do the math.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-bold theme-cta-btn px-6 py-3 rounded-full transition-all group theme-cta-shadow"
              >
                Stop Wasting Time
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Calculator Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full max-w-md glass p-8 rounded-[40px] relative shadow-2xl"
            style={{ border: "1px solid var(--border-hover)" }}
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl theme-bg-icon flex items-center justify-center text-primary" style={{ border: "1px solid var(--border-hover)" }}>
                <Calculator size={24} />
              </div>
              <h3 className="text-xl font-bold theme-text">ROI Calculator</h3>
            </div>

            <div className="space-y-8 mb-10">
              {/* Slider 1 */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold theme-text flex items-center gap-2">
                    <DollarSign size={16} className="text-emerald-500" />
                    Your Hourly Rate
                  </label>
                  <span className="font-mono font-bold text-emerald-500">${hourlyRate}/hr</span>
                </div>
                <input 
                  type="range" 
                  min="20" 
                  max="300" 
                  step="10" 
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                  style={{ backgroundColor: "var(--border-hover)" }}
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-semibold theme-text flex items-center gap-2">
                    <Clock size={16} className="text-blue-500" />
                    Admin Hours / Week
                  </label>
                  <span className="font-mono font-bold text-blue-500">{hoursSpent} hrs</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="40" 
                  step="1" 
                  value={hoursSpent}
                  onChange={(e) => setHoursSpent(Number(e.target.value))}
                  className="w-full accent-primary h-2 rounded-lg appearance-none cursor-pointer"
                  style={{ backgroundColor: "var(--border-hover)" }}
                />
              </div>
            </div>

            {/* Result */}
            <div className="p-6 rounded-3xl bg-primary/5 relative overflow-hidden group" style={{ border: "1px solid var(--border-hover)" }}>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <p className="text-[10px] font-bold theme-text-muted uppercase tracking-widest mb-2 relative z-10">Value of lost time</p>
              
              <div className="flex items-baseline gap-2 mb-2 relative z-10">
                <span className="text-4xl md:text-5xl font-bold text-gradient">${monthlyLost.toLocaleString()}</span>
                <span className="text-sm font-medium theme-text-secondary">/ month</span>
              </div>
              
              <p className="text-xs font-medium theme-text-secondary relative z-10">
                Our services start at a fraction of this cost. You're literally losing money by doing it yourself.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
