"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAppStore } from "@/store";
import { Search } from "lucide-react";
import RoleSelector from "@/components/ui/RoleSelector";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "WORK", href: "#work" },
    { name: "ABOUT", href: "#origin" },
    { name: "EXPERIENCE", href: "#experience" },
    { name: "LAB", href: "#lab" },
  ];

  const { toggleCommandPalette } = useAppStore();

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "py-3 bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
            : "py-6 md:py-8 bg-transparent border-b border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px] bg-accent/80 origin-left z-50"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center max-w-7xl gap-3">
          <Link
            href="/"
            aria-label="Vinay Kumar Reddy — Home"
            className="font-display font-bold text-xl tracking-tight z-50 group flex items-baseline min-h-[44px] items-center shrink-0"
          >
            <span className="text-primary group-hover:text-accent transition-colors duration-300">
              VINAY
            </span>
            <span className="text-accent group-hover:animate-pulse">.</span>
            <span className="hidden sm:inline text-xs font-mono ml-2 opacity-0 group-hover:opacity-50 transition-opacity duration-300 text-secondary">
              / 2026
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <ul className="flex space-x-6 lg:space-x-8 text-sm font-mono tracking-wider text-secondary">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="relative py-2 hover:text-primary transition-colors after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[1px] after:w-full after:bg-accent after:origin-left after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100 after:transition-transform after:duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={toggleCommandPalette}
              aria-label="Open command palette"
              className="flex items-center space-x-2 px-3 min-h-[40px] bg-surface border border-border rounded-sm hover:bg-border transition-colors font-mono text-xs text-secondary group"
              title="Command Palette (Cmd+K / Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 group-hover:text-primary transition-colors" aria-hidden="true" />
              <span className="opacity-80 group-hover:opacity-100 transition-opacity">
                CMD+K
              </span>
            </button>

            <RoleSelector />

            <a
              href="#contact"
              className="px-5 min-h-[40px] inline-flex items-center border border-border text-sm font-mono hover:bg-primary hover:text-background transition-colors duration-300 rounded-sm whitespace-nowrap"
            >
              LET&apos;S TALK
            </a>
          </nav>

          {/* Mobile / Tablet menu button */}
          <div className="flex items-center space-x-2 lg:hidden z-50">
            <RoleSelector />
            <button
              type="button"
              onClick={toggleCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-secondary hover:text-primary transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="text-primary font-mono text-xs uppercase tracking-widest min-h-[44px] px-2 inline-flex items-center justify-end"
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col justify-center items-center lg:hidden pt-20"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-5 min-h-[44px] px-3 font-mono text-xs uppercase tracking-widest text-primary"
            >
              CLOSE
            </button>
            <nav aria-label="Mobile" className="flex flex-col items-center space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display text-4xl font-medium tracking-tight hover:text-accent transition-colors text-primary min-h-[44px] inline-flex items-center"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 px-8 min-h-[48px] inline-flex items-center border border-border text-sm font-mono hover:bg-primary hover:text-background transition-colors duration-300 rounded-sm text-primary"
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
