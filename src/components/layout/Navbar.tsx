"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { useAppStore } from "@/store";
import { Search } from "lucide-react";
import RoleSelector from "@/components/ui/RoleSelector";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { name: "WORK", href: "#work" },
    { name: "ABOUT", href: "#about" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "LAB", href: "#lab" },
  ];

  const { toggleCommandPalette } = useAppStore();

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "py-3 bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
            : "py-8 bg-transparent border-b border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div 
        className="absolute top-0 left-0 right-0 h-[2px] bg-accent/80 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />
      
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
        <Link href="/" className="font-display font-bold text-xl tracking-tight z-50 group flex items-baseline">
          <span className="text-primary group-hover:text-accent transition-colors duration-300">VINAY</span>
          <span className="text-accent group-hover:animate-pulse">.</span>
          <span className="text-xs font-mono ml-2 opacity-0 group-hover:opacity-50 transition-opacity duration-300 text-secondary">
            / 2026
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8 text-sm font-mono tracking-wider text-secondary">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-primary transition-colors hover:underline decoration-accent underline-offset-4"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <button
            onClick={toggleCommandPalette}
            className="flex items-center space-x-2 px-3 py-1.5 bg-surface border border-border rounded-sm hover:bg-border transition-colors font-mono text-xs text-secondary group"
            title="Command Palette"
          >
            <Search className="w-3 h-3 group-hover:text-primary transition-colors" />
            <span className="opacity-70 group-hover:opacity-100 transition-opacity">CMD+K</span>
          </button>
          
          <RoleSelector />

          <a
            href="#contact"
            className="px-5 py-2 border border-border text-sm font-mono hover:bg-primary hover:text-background transition-colors duration-300 rounded-sm"
          >
            LET&apos;S TALK
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-4 md:hidden z-50">
          <RoleSelector />
          <button
            onClick={toggleCommandPalette}
            className="text-secondary hover:text-primary transition-colors hidden sm:block"
          >
            <Search className="w-4 h-4" />
          </button>
          <button 
            className="text-primary font-mono text-sm uppercase tracking-widest relative w-12 h-6 flex items-center justify-end"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col justify-center items-center md:hidden pt-20"
          >
            <nav className="flex flex-col items-center space-y-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-4xl font-medium tracking-tight hover:text-accent transition-colors text-primary"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 px-8 py-3 border border-border text-sm font-mono hover:bg-primary hover:text-background transition-colors duration-300 rounded-sm text-primary"
              >
                LET&apos;S TALK
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
