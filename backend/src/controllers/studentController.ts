import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth";

export const getStudents = async (_req: AuthRequest, res: Response) => {
  const students = await prisma.student.findMany({ orderBy: { createdAt: "desc" } });
  return res.json(students);
};

export const getStudent = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const student = await prisma.student.findUnique({ where: { id } });

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  return res.json(student);
};

export const createStudent = async (req: AuthRequest, res: Response) => {
  const { fullName, email, mobile, gender, dob } = req.body;

  if (!fullName || !email || !mobile || !gender || !dob) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const existing = await prisma.student.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ message: "A student with this email already exists" });
  }

  const student = await prisma.student.create({
    data: { fullName, email, mobile, gender, dob: new Date(dob) },
  });

  return res.status(201).json(student);
};

export const updateStudent = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { fullName, email, mobile, gender, dob } = req.body;

  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (email && email !== student.email) {
    const emailTaken = await prisma.student.findUnique({ where: { email } });
    if (emailTaken) {
      return res.status(409).json({ message: "A student with this email already exists" });
    }
  }

  const updated = await prisma.student.update({
    where: { id },
    data: {
      fullName: fullName ?? student.fullName,
      email: email ?? student.email,
      mobile: mobile ?? student.mobile,
      gender: gender ?? student.gender,
      dob: dob ? new Date(dob) : student.dob,
    },
  });

  return res.json(updated);
};

export const deleteStudent = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  await prisma.student.delete({ where: { id } });

  return res.json({ message: "Student deleted" });
};
