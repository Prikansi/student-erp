// controllers/student.controller.ts
import { Request, Response } from "express";
import * as studentService from "./../../services/studentService/student.service";


export const getStudentDashboard = async (req: any, res: Response) => {
  try {
    const studentId = req.user?.id;

    if (!studentId) return res.status(401).json({ message: "Unauthorized" });

    const data = await studentService.getStudentDashBoard(studentId);

    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch student dashboard" });
  }
};