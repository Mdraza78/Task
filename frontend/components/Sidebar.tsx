"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: Props) {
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
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      <aside
        className={`w-64 lg:w-56 shrink-0 h-screen fixed lg:sticky top-0 bg-white border-r border-gray-200 flex flex-col z-40 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="px-5 py-5 border-b border-gray-100 flex items-center justify-between">
          <span className="font-semibold text-gray-800">Student Management</span>
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-gray-600 text-xl leading-none"
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <Link href="/dashboard" className={linkClass("/dashboard")} onClick={onClose}>
            Dashboard
          </Link>
          <Link href="/students" className={linkClass("/students")} onClick={onClose}>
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
    </>
  );
}