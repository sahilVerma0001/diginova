"use client";

import { motion } from "framer-motion";
import { PhoneCall, ClipboardCheck, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Free Strategy Call",
    desc: "Tell us what's eating your time. We'll map out exactly how a VA + website can free up 20+ hours a week."
  },
  {
    icon: ClipboardCheck,
    title: "Custom Game Plan",
    desc: "Within 24 hours, you'll get a clear plan with pricing — no surprise fees, no vague timelines."
  },
  {
    icon: Rocket,
    title: "We Hit the Ground Running",
    desc: "Your VA starts within 48 hours. Website development kicks off immediately. You'll see progress from Day 1."
  },
  {
    icon: TrendingUp,
    title: "You Focus on Growth",
    desc: "While we handle the grind, you focus on closing deals and scaling. We report results weekly."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
              // Getting started takes 5 minutes
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-2xl md:text-3xl font-bold theme-text mb-6"
          >
            From overwhelmed to <span className="text-gradient">in control</span> — in 4 simple steps.
          </motion.h2>
          <p className="theme-text-secondary max-w-xl mx-auto">
            No complicated onboarding. No endless meetings. Just tell us what you need, and we make it happen.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[1px] z-0" style={{ background: "linear-gradient(to right, transparent, var(--border-hover), transparent)" }} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <div className="w-[120px] h-[120px] rounded-[40px] glass flex items-center justify-center mb-8 group-hover:glow-sm transition-all duration-500 relative" style={{ border: "1px solid var(--border)" }}>
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full theme-bg flex items-center justify-center text-[10px] font-bold theme-text-muted font-mono" style={{ border: "1px solid var(--border-hover)" }}>
                    0{i + 1}
                  </div>
                  <step.icon size={32} className="theme-text group-hover:text-primary transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold theme-text mb-3 tracking-tight">
                  {step.title}
                </h3>
                
                <p className="text-sm theme-text-secondary leading-relaxed max-w-[220px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
