"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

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
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        isScrolled
          ? "py-4 bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
          : "py-8 bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
        <Link href="/" className="font-display font-bold text-xl tracking-tight z-50 hover:text-accent transition-colors">
          {portfolioData.profile.name.split(" ")[0]}
          <span className="text-accent">.</span>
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
          
          <a
            href="#contact"
            className="px-5 py-2 border border-border text-sm font-mono hover:bg-primary hover:text-background transition-colors duration-300 rounded-sm"
          >
            LET'S TALK
          </a>
        </nav>

        {/* Mobile menu button (Simplified for this version) */}
        <button className="md:hidden text-primary font-mono text-sm">
          MENU
        </button>
      </div>
    </motion.header>
  );
}
