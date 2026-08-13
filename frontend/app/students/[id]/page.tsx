"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import DashboardLayout from "@/components/DashboardLayout";
import StudentForm from "@/components/StudentForm";
import { Student } from "@/lib/types";

export default function EditStudentPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/students/${id}`)
      .then((res) => setStudent(res.data))
      .catch(() => router.replace("/students"))
      .finally(() => setLoading(false));
  }, [id, router]);

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800">Edit Student</h1>
        {loading && <p className="text-gray-400 mt-6">Loading...</p>}
        {!loading && student && (
          <StudentForm mode="edit" studentId={id} initialData={student} />
        )}
      </div>
    </DashboardLayout>
  );
}