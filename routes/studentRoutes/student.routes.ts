// ✅ Get full student dashboard info

import express from "express";
import { verifyToken } from "../../middleware/middleware";
import { allowRoles } from "../../middleware/role.middleware";
import * as studentController from "../../controllers/studentController.ts/student.controller";
const router = express.Router();

router.get(
  "/me",verifyToken, allowRoles("STUDENT"), studentController.getStudentDashboard,
);


export default router;