"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store";

export default function EasterEggs() {
  const keysRef = useRef("");
  const { setVisualMode } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture when typing in inputs
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      keysRef.current = (keysRef.current + e.key).slice(-6);
        
      if (keysRef.current.toLowerCase().endsWith("hello")) {
        console.log("%cHello there! You found a secret.", "color: #8B5CF6; font-size: 20px; font-weight: bold;");
        setVisualMode("signal");
        setTimeout(() => setVisualMode("default"), 3000);
      }

      if (keysRef.current.toLowerCase().endsWith("vinova")) {
        console.log("%c[VINOVA_AI] System Access Granted.", "color: #00FF00; font-size: 16px; font-weight: bold; font-family: monospace;");
        setVisualMode("signal");
      }

      // Single key 'v' triggers the console message
      if (e.key.toLowerCase() === 'v') {
        console.log("%c[BUILD LOG] Naidu Vinay Kumar Reddy. 2026.", "color: #8B5CF6; font-size: 14px; font-weight: bold;");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setVisualMode]);

  return null;
}
