"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import { User } from "@/lib/types";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    api
      .get("/students")
      .then((res) => setTotal(res.data.length))
      .catch(() => setTotal(0))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 px-8 py-10">
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome{user ? `, ${user.fullName}` : ""}
          </h1>
          <p className="text-gray-500 mt-1">Here&apos;s a quick overview of your data</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <p className="text-sm text-gray-500">Total Students</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {loading ? "..." : total}
              </p>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
