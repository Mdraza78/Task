"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="min-h-screen lg:flex">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

        <div className="flex-1 min-w-0">
          <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <span className="font-semibold text-gray-800">Student Management</span>
            <button
              onClick={() => setMenuOpen(true)}
              className="text-gray-600 p-1"
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </header>

          <main className="px-4 sm:px-6 lg:px-8 py-6 lg:py-10">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}