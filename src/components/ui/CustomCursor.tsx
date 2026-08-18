"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const timer = setTimeout(() => setIsVisible(true), 0);

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check for interactive elements
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setCursorVariant("interactive");
      } else if (target.closest("[data-cursor='project']")) {
        setCursorVariant("project");
      } else if (target.closest("[data-cursor='experiment']")) {
        setCursorVariant("experiment");
      } else if (target.closest("[data-cursor='technology']")) {
        setCursorVariant("technology");
      } else {
        setCursorVariant("default");
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [pathname]); // Re-bind when pathname changes

  if (!isVisible) return null;

  const variants = {
    default: {
      x: mousePosition.x - 4,
      y: mousePosition.y - 4,
      width: 8,
      height: 8,
      backgroundColor: "var(--color-primary)",
      mixBlendMode: "difference" as const,
    },
    interactive: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      width: 48,
      height: 48,
      backgroundColor: "transparent",
      border: "1px solid var(--color-primary)",
      mixBlendMode: "difference" as const,
    },
    project: {
      x: mousePosition.x + 15,
      y: mousePosition.y + 15,
      width: "auto",
      height: "auto",
      padding: "8px 16px",
      borderRadius: "9999px",
      backgroundColor: "var(--color-primary)",
      color: "var(--color-background)",
      mixBlendMode: "normal" as const,
    },
    experiment: {
      x: mousePosition.x + 15,
      y: mousePosition.y + 15,
      width: "auto",
      height: "auto",
      padding: "8px 16px",
      borderRadius: "9999px",
      backgroundColor: "transparent",
      border: "1px dashed var(--color-primary)",
      color: "var(--color-primary)",
      mixBlendMode: "difference" as const,
    },
    technology: {
      x: mousePosition.x + 15,
      y: mousePosition.y + 15,
      width: "auto",
      height: "auto",
      padding: "8px 16px",
      borderRadius: "9999px",
      backgroundColor: "transparent",
      border: "1px solid var(--color-accent)",
      color: "var(--color-accent)",
      mixBlendMode: "screen" as const,
    },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-50 flex items-center justify-center font-mono text-xs font-bold"
      variants={variants}
      animate={cursorVariant}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    >
      {cursorVariant === "project" && <span className="whitespace-nowrap">OPEN PROJECT ↗</span>}
      {cursorVariant === "experiment" && <span className="whitespace-nowrap">RUN EXPERIMENT ↗</span>}
      {cursorVariant === "technology" && <span className="whitespace-nowrap">EXPLORE ↗</span>}
    </motion.div>
  );
}
