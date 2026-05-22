"use client";

import { motion } from "framer-motion";
import { UserCheck, Code, Megaphone, Film, Image, Wrench, Zap, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: UserCheck,
    title: "Virtual Assistant",
    tag: "Most Popular",
    description: "Stop wasting hours on emails, scheduling, and admin work. Our trained VAs handle your daily operations so you can focus on what makes you money.",
    results: ["Email & Calendar Management", "Client Communication", "Data Entry & Research"],
    highlight: true
  },
  {
    icon: Code,
    title: "Web Development",
    tag: "High Demand",
    description: "Your website is your 24/7 salesperson. We build fast, beautiful sites that actually convert visitors into paying customers — not just look pretty.",
    results: ["Custom Websites & Landing Pages", "E-Commerce Solutions", "Ongoing Maintenance"],
    highlight: true
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    tag: "Also Available",
    description: "Get found by the right people. We run targeted campaigns across social media and search that bring real leads, not just vanity metrics.",
    results: ["Social Media Management", "SEO & Content Strategy", "Paid Ads Management"],
    highlight: false
  },
  {
    icon: Film,
    title: "Video Editing",
    tag: "Also Available",
    description: "Turn raw footage into scroll-stopping content. From YouTube videos to social reels, we make your brand look professional and engaging.",
    results: ["YouTube & Social Reels", "Promotional Videos", "Podcast Editing"],
    highlight: false
  },
  {
    icon: Image,
    title: "Photo Editing",
    tag: "Also Available",
    description: "First impressions matter. We enhance your product photos, brand imagery, and social content to make your business look world-class.",
    results: ["Product Photography", "Brand Asset Design", "Social Media Graphics"],
    highlight: false
  },
  {
    icon: Wrench,
    title: "Tech Support",
    tag: "Also Available",
    description: "Need help with tools, software, or technical setups? We troubleshoot and configure your tech stack so everything runs smoothly.",
    results: ["Software Setup & Migration", "Tool Integration", "Technical Troubleshooting"],
    highlight: false
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                // Everything you need under one roof
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-3xl md:text-4xl font-bold theme-text leading-tight"
            >
              One team. <span className="text-gradient">Every skill you need.</span> Zero headaches.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="theme-text-secondary max-w-sm mb-2"
          >
            Why hire 5 different freelancers when you can get one reliable team that handles everything? We're your unfair advantage.
          </motion.p>
        </div>

        {/* Primary Services - Large Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {services.filter(s => s.highlight).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-8 rounded-[32px] group hover:glow-sm transition-all duration-500 flex flex-col h-full relative overflow-hidden"
            >
              {/* Popular tag */}
              <div className="absolute top-6 right-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                  {service.tag}
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl theme-bg-icon flex items-center justify-center mb-6 theme-glass-border transition-colors duration-500">
                <service.icon className="w-6 h-6 theme-text group-hover:text-primary transition-colors" />
              </div>
              
              <h3 className="font-heading text-xl md:text-2xl font-bold theme-text mb-3 leading-tight">
                {service.title}
              </h3>
              
              <p className="text-sm md:text-base theme-text-secondary mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-auto space-y-3">
                {service.results.map((result, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Zap size={14} className="text-primary fill-current" />
                    <span className="text-xs font-semibold theme-text-secondary">{result}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 flex justify-between items-center" style={{ borderTop: "1px solid var(--border)" }}>
                <span className="text-[10px] font-bold theme-text-muted uppercase tracking-widest">Get Started</span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center theme-text transition-all" style={{ border: "1px solid var(--border-hover)" }}>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Services - Compact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.filter(s => !s.highlight).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass p-6 rounded-3xl group hover:glow-sm transition-all duration-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl theme-bg-icon flex items-center justify-center theme-glass-border transition-colors duration-500">
                  <service.icon className="w-5 h-5 theme-text group-hover:text-primary transition-colors" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest theme-text-muted">{service.tag}</span>
              </div>
              
              <h3 className="font-heading text-lg font-bold theme-text mb-2">
                {service.title}
              </h3>
              
              <p className="text-sm theme-text-secondary leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
