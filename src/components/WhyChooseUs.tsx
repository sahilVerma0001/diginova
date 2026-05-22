"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, DollarSign, HeadphonesIcon, CheckCircle2 } from "lucide-react";

const reasons = [
  {
    icon: DollarSign,
    title: "Save 70% vs hiring in-house",
    desc: "A full-time employee costs $4,000+/month. Our VA + Web Dev bundle starts at a fraction of that — same quality, zero overhead."
  },
  {
    icon: Clock,
    title: "Start in 48 hours, not 48 days",
    desc: "No long onboarding or training. We match you with a pre-trained VA and start building your website within 2 business days."
  },
  {
    icon: ShieldCheck,
    title: "One team, zero miscommunication",
    desc: "No more chasing 5 different freelancers. One dedicated team, one point of contact, one Slack channel. It just works."
  },
  {
    icon: HeadphonesIcon,
    title: "We don't disappear on you",
    desc: "Every client gets a dedicated account manager. Weekly check-ins, instant Slack support, and transparent reporting — always."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square w-full max-w-md mx-auto"
            >
              {/* Decorative background shapes */}
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full" style={{ border: "1px solid var(--border)" }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] rounded-full" style={{ border: "1px solid var(--border)" }} />
              
              {/* Central Visual - Cost Comparison */}
              <div className="relative z-10 w-full h-full glass rounded-[60px] overflow-hidden p-1 shadow-2xl" style={{ border: "1px solid var(--border-hover)" }}>
                <div className="w-full h-full theme-bg-code rounded-[58px] overflow-hidden flex flex-col p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold theme-text uppercase tracking-widest">Your Savings</p>
                      <p className="text-[10px] theme-text-muted">vs. Traditional Hiring</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {[
                      { label: "In-house Team Cost", value: "$12,000/mo", width: "100%" },
                      { label: "Freelancer Chaos", value: "$6,500/mo", width: "55%" },
                      { label: "DigiNova Package", value: "From $1,500/mo", width: "15%" }
                    ].map((item, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold theme-text-secondary uppercase">
                          <span>{item.label}</span>
                          <span className={i === 2 ? "text-emerald-500" : ""}>{item.value}</span>
                        </div>
                        <div className="h-1.5 w-full theme-progress-track rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: item.width }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full ${i === 2 ? "bg-emerald-500" : "bg-red-400/60"}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto p-6 glass rounded-3xl" style={{ border: "1px solid var(--border-hover)" }}>
                    <p className="text-sm font-bold theme-text mb-2 leading-tight">You save up to $10,000+/month</p>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] theme-text-secondary">Same quality. No overhead. No risk.</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                // Why smart founders choose us
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-3xl md:text-4xl font-bold theme-text mb-8"
            >
              They tried freelancers. They tried agencies. <span className="text-gradient">Then they found us.</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {reasons.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl theme-bg-icon flex items-center justify-center theme-text" style={{ border: "1px solid var(--border-hover)" }}>
                    <item.icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold theme-text">{item.title}</h4>
                  <p className="text-sm theme-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
