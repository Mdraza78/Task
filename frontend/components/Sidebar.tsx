"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const linkClass = (path: string) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium ${
      pathname === path
        ? "bg-primary text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-56 shrink-0 h-screen sticky top-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="px-5 py-5 border-b border-gray-100">
        <span className="font-semibold text-gray-800">Student Management</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <Link href="/dashboard" className={linkClass("/dashboard")}>
          Dashboard
        </Link>
        <Link href="/students" className={linkClass("/students")}>
          Students
        </Link>
      </nav>

      <div className="px-3 py-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
