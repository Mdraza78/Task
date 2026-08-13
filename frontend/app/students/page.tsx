"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import ConfirmDialog from "@/components/ConfirmDialog";
import { Student } from "@/lib/types";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadStudents = () => {
    setLoading(true);
    api
      .get("/students")
      .then((res) => setStudents(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    await api.delete(`/students/${deleteId}`);
    setDeleteId(null);
    loadStudents();
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 px-8 py-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Students</h1>
            <Link
              href="/students/new"
              className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Add Student
            </Link>
          </div>

          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-gray-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Mobile</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                      Loading...
                    </td>
                  </tr>
                )}
                {!loading && students.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-400">
                      No students yet
                    </td>
                  </tr>
                )}
                {students.map((s) => (
                  <tr key={s.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 text-gray-800">{s.fullName}</td>
                    <td className="px-4 py-3 text-gray-600">{s.email}</td>
                    <td className="px-4 py-3 text-gray-600">{s.mobile}</td>
                    <td className="px-4 py-3 text-gray-600 capitalize">{s.gender}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <Link
                          href={`/students/${s.id}`}
                          className="text-primary font-medium hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => setDeleteId(s.id)}
                          className="text-red-600 font-medium hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>

        <ConfirmDialog
          open={!!deleteId}
          title="Delete student"
          message="This action cannot be undone. Are you sure you want to continue?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      </div>
    </ProtectedRoute>
  );
}
