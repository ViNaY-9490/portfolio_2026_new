"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<"default" | "interactive" | "text">("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const checkPointer = () => {
      const fine = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setEnabled(fine && !coarse && !reduced);
    };
    checkPointer();
    window.addEventListener("resize", checkPointer);

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) {
        setCursorState("default");
        return;
      }

      if (
        target.closest("a, button, [data-cursor='interactive'], [role='button']")
      ) {
        setCursorState("interactive");
      } else if (
        target.closest("h1, h2, h3, h4, p, li, code, pre, input, textarea, [data-cursor='text']")
      ) {
        setCursorState("text");
      } else {
        setCursorState("default");
      }
    };

    const handleMouseLeave = () => {
      setMousePosition({ x: -100, y: -100 });
      setCursorState("default");
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", checkPointer);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const size =
    cursorState === "interactive" ? 18 : cursorState === "text" ? 6 : 10;
  const opacity =
    cursorState === "text" ? 0.3 : cursorState === "interactive" ? 0.65 : 0.55;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[100] bg-primary"
        animate={{
          x: mousePosition.x - size / 2,
          y: mousePosition.y - size / 2,
          width: size,
          height: size,
          opacity,
        }}
        transition={{
          type: "spring",
          stiffness: 750,
          damping: 36,
          mass: 0.15,
        }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-9 h-9 border border-primary/25 rounded-full pointer-events-none z-[99]"
        animate={{
          x: mousePosition.x - 18,
          y: mousePosition.y - 18,
          scale: cursorState === "interactive" ? 1.3 : cursorState === "text" ? 0.6 : 1,
          opacity: cursorState === "text" ? 0 : 0.7,
        }}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 26,
          mass: 0.35,
        }}
      />
    </>
  );
}
