"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StudentForm from "@/components/StudentForm";

export default function NewStudentPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800">Add Student</h1>
        <StudentForm mode="create" />
      </div>
    </DashboardLayout>
  );
}