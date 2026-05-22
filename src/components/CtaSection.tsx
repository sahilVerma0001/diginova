"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Calendar, Rocket } from "lucide-react";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-12 md:p-20 rounded-[60px] shadow-2xl relative overflow-hidden text-center"
          style={{ border: "1px solid var(--border-hover)" }}
        >
          {/* Animated decorative elements */}
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-20 h-20 theme-bg-icon rounded-3xl flex items-center justify-center mx-auto mb-8 relative group"
            style={{ border: "1px solid var(--border-hover)" }}
          >
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl group-hover:bg-primary/40 transition-colors duration-500" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative z-10"
            >
              <Rocket className="w-10 h-10 text-primary group-hover:scale-110 transition-transform duration-500" />
            </motion.div>
          </motion.div>
          
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 theme-text leading-tight">
            Every day you wait, your competitors <span className="text-gradient">get ahead.</span>
          </h2>

          <p className="text-lg md:text-xl theme-text-secondary mb-4 max-w-2xl mx-auto leading-relaxed">
            Right now, you're spending hours on tasks that a trained VA can handle — and losing customers to businesses with better websites.
          </p>

          <p className="text-base font-semibold theme-text mb-8 max-w-xl mx-auto">
            Book a free 15-min strategy call. We'll show you exactly how to save 25+ hours a week and 2x your online conversions. No pressure, no commitment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="#contact"
              className="group flex items-center justify-center gap-3 theme-cta-btn px-10 py-5 rounded-full font-bold text-lg transition-all theme-cta-shadow"
            >
              Get Your Free Strategy Call
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="https://wa.me/9216161322?text=Hi%20DigiNova%21%20I%27m%20ready%20to%20stop%20doing%20everything%20myself.%20Let%27s%20chat%20about%20how%20you%20can%20help."
              target="_blank"
              className="flex items-center justify-center gap-3 glass theme-text px-10 py-5 rounded-full font-bold text-lg transition-all"
              style={{ border: "1px solid var(--border-hover)" }}
            >
              <Calendar className="w-6 h-6 text-primary" />
              WhatsApp Us
            </Link>
          </div>

          {/* <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex justify-center"
          >
            <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Only 3 spots left for May onboarding
            </div>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  );
}
