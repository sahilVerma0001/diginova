"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, BarChart3, Code2, Sparkles } from "lucide-react";
import Link from "next/link";

const FloatingCard = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ 
      duration: 0.8, 
      delay,
      ease: [0.23, 1, 0.32, 1]
    }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className={`glass-card p-4 rounded-2xl shadow-2xl absolute pointer-events-none md:pointer-events-auto ${className}`}
  >
    {children}
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            {/* <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Only 3 client slots left this month
            </div> */}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight mb-6 theme-text"
          >
            Stop Doing Everything Yourself. <span className="text-gradient">We'll Handle It.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl theme-text-secondary mb-10 max-w-xl leading-relaxed"
          >
            From dedicated virtual assistants who run your day-to-day, to websites that turn visitors into paying customers — we give you the team and tools to grow without the burnout.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12 items-start"
          >
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <Link
                href="#contact"
                className="group flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 transition-all glow-sm hover:glow-md"
              >
                Claim Your Free Strategy Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-xs theme-text-muted text-center font-medium">No credit card required • 15 min chat</p>
            </div>
            <Link
              href="#services"
              className="flex items-center justify-center px-8 py-4 rounded-full font-bold glass transition-all theme-glass-border theme-text w-full sm:w-auto"
            >
              See What We Do
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-6 p-4 rounded-2xl glass theme-glass-border inline-flex"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 theme-avatar-border overflow-hidden" style={{ backgroundColor: "var(--icon-bg)" }}>
                  <img 
                    src={`https://i.pravatar.cc/150?u=${i + 10}`} 
                    alt="Happy Client" 
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              ))}
            </div>
            <div className="text-sm">
              <div className="flex gap-0.5 text-yellow-500 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Sparkles key={i} size={14} className="fill-current" />
                ))}
              </div>
              <p className="theme-text-secondary font-medium">Trusted by <span className="theme-text font-bold">50+ founders</span> & businesses</p>
            </div>
          </motion.div>
        </div>

        {/* Visual Elements - Desktop Only Floating Cards */}
        <div className="relative h-[500px] hidden lg:block">
          {/* Main Visual Card - Tasks Being Handled */}
          <FloatingCard className="top-10 right-0 w-[400px] z-20" delay={0.4}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold theme-text-muted uppercase tracking-widest">Your tasks — handled</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span className="theme-text-secondary">Inbox managed & responded — <span className="theme-text font-semibold">42 emails</span></span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span className="theme-text-secondary">Client website launched — <span className="theme-text font-semibold">0 bugs</span></span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span className="theme-text-secondary">Social media scheduled — <span className="theme-text font-semibold">7 days</span></span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span className="theme-text-secondary">Meeting notes documented — <span className="theme-text font-semibold">Done</span></span>
              </div>
            </div>
          </FloatingCard>

          {/* Hours Saved Card */}
          <FloatingCard className="bottom-10 left-0 w-[280px] z-30" delay={0.6}>
            <div className="flex items-center justify-between mb-6">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <BarChart3 size={20} />
              </div>
              <span className="text-[10px] font-bold theme-text-muted uppercase tracking-widest">Hours Saved / Week</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-end gap-1 h-20 items-baseline">
                {[40, 60, 45, 80, 55, 95, 70, 100].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 1 + (i * 0.1), duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-primary/20 to-primary rounded-t-sm"
                  />
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold theme-text">25+ hrs</span>
                <span className="text-[10px] text-emerald-500 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">saved weekly</span>
              </div>
            </div>
          </FloatingCard>

          {/* Speed Card */}
          <FloatingCard className="top-[60%] right-[-20px] w-[240px] z-10" delay={0.8}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-xs font-bold theme-text">Get Started in 48hrs</p>
                <p className="text-[10px] theme-text-muted">No long onboarding</p>
              </div>
            </div>
          </FloatingCard>

          {/* Abstract Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 opacity-30">
            <div className="absolute inset-0 rounded-full scale-[1.2]" style={{ border: "1px solid var(--border)" }} />
            <div className="absolute inset-0 rounded-full scale-[1.5]" style={{ border: "1px solid var(--border)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
