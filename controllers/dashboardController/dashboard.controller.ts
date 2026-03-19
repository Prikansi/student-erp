import { Request, Response } from "express";
import { getDashboardData } from "../../services/dashboard/dashboard.service";

export const getDashboardUser = async (req: any, res: Response) => {
  try {
    const user = req.user;
    const data = await getDashboardData(user);
    res.status(200).json(data);
  } catch (error: any) {
    console.error(error.message);
    res.status(500).json({
      message: error.message || "Server error",
    });
  }
};
