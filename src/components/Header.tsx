"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Work", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Why Us", href: "#why-us" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div 
          className={`relative flex justify-between items-center px-6 py-3 rounded-2xl transition-all duration-500 border ${
            isScrolled ? "glass theme-shadow" : "bg-transparent"
          }`}
          style={{ borderColor: isScrolled ? "var(--glass-border)" : "transparent" }}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight theme-text">
              Digi<span className="text-primary">Nova</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium theme-text-secondary hover:!color-[var(--text-primary)] transition-colors relative group"
                style={{ color: "var(--text-secondary)" }}
              >
                <span className="hover-text-primary">{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link 
              href="#contact" 
              className="text-sm font-semibold theme-cta-btn px-6 py-2.5 rounded-full transition-all flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <Link 
              href="#contact" 
              className="text-xs font-bold theme-cta-btn px-4 py-2 rounded-full transition-all"
            >
              Book Call
            </Link>
            <ThemeToggle />
            <button
              className="theme-text p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full px-6 pt-2"
          >
            <div className="glass theme-glass-border rounded-2xl p-6 flex flex-col gap-6 shadow-2xl">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="text-lg font-medium theme-text-secondary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)} 
                className="text-lg font-semibold theme-cta-btn px-5 py-4 rounded-xl text-center flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
