import { getDashboardUser } from './../../controllers/dashboardController/dashboard.controller';
import express from "express";
import { verifyToken } from "../../middleware/middleware";


const router = express.Router();

// ✅ Protected route
router.get("/dashboard", verifyToken, getDashboardUser);

export default router;