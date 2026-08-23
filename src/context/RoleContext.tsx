"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type RoleMode = "developer" | "recruiter" | "manager";

interface RoleContextType {
  role: RoleMode;
  setRole: (role: RoleMode) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<RoleMode>("developer");
  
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
