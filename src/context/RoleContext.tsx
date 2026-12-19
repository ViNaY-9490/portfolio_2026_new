"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type RoleMode =
  | "developer"
  | "recruiter"
  | "judge"
  | "client"
  | "collaborator"
  | "manager";

export const VALID_MODES: RoleMode[] = [
  "recruiter",
  "developer",
  "judge",
  "client",
  "collaborator",
  "manager",
];

const STORAGE_KEY = "vinay-portfolio-mode-v1";

interface RoleContextType {
  role: RoleMode;
  setRole: (role: RoleMode) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

function isRoleMode(value: string | null): value is RoleMode {
  return value !== null && (VALID_MODES as string[]).includes(value);
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<RoleMode>("developer");

  // Hydrate initial mode from ?mode=<role> first, then localStorage (try/catch)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const urlMode = params.get("mode")?.toLowerCase() ?? null;
        if (isRoleMode(urlMode)) {
          setRoleState(urlMode);
          localStorage.setItem(STORAGE_KEY, urlMode);
          return;
        }
        const saved = localStorage.getItem(STORAGE_KEY);
        if (isRoleMode(saved)) {
          setRoleState(saved);
        }
      } catch {
        // ignore storage / URL errors in restricted environments
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const setRole = useCallback((next: RoleMode) => {
    setRoleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set("mode", next);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore storage / history errors
    }
  }, []);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error("useRole must be used within a RoleProvider");
  }
  return context;
}
