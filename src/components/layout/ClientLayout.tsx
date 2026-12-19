"use client";

import { useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { useAppStore } from "@/store";
import CommandPalette from "@/components/ui/CommandPalette";
import EasterEggs from "@/components/ui/EasterEggs";
import CustomCursor from "@/components/ui/CustomCursor";
import { RoleProvider } from "@/context/RoleContext";
import { PreloaderProvider } from "@/components/ui/Preloader";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { visualMode } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <RoleProvider>
          <PreloaderProvider>
            <div className={`min-h-full flex flex-col transition-colors duration-500 ease-in-out mode-${mounted ? visualMode : "default"}`}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:px-5 focus:py-2.5 focus:bg-primary focus:text-background focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:rounded-sm"
              >
                Skip to content
              </a>
              {mounted && <CustomCursor />}
              {mounted && <CommandPalette />}
              {mounted && <EasterEggs />}
              {children}
            </div>
          </PreloaderProvider>
        </RoleProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
