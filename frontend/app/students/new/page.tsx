"use client";

import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";
import StudentForm from "@/components/StudentForm";

export default function NewStudentPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 max-w-2xl px-8 py-10">
          <h1 className="text-2xl font-bold text-gray-800">Add Student</h1>
          <StudentForm mode="create" />
        </main>
      </div>
    </ProtectedRoute>
  );
}
