import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { Header } from "./Header";

interface AppLayoutProps {
  children?: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-nv-cream">
      <Header />
      <main className="flex-1">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}