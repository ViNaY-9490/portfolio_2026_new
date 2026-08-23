"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "@/store";
import CommandPalette from "@/components/ui/CommandPalette";
import EasterEggs from "@/components/ui/EasterEggs";
import CustomCursor from "@/components/ui/CustomCursor";
import { RoleProvider } from "@/context/RoleContext";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { visualMode } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <RoleProvider>
      <div className={`min-h-full flex flex-col transition-colors duration-500 ease-in-out mode-${mounted ? visualMode : "default"}`}>
        {mounted && <CustomCursor />}
        {mounted && <CommandPalette />}
        {mounted && <EasterEggs />}
        {children}
      </div>
    </RoleProvider>
  );
}
