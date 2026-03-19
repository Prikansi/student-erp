import { Router } from 'express'
import * as userController from "../controllers/user.controller";
import { verifyToken } from '../middleware/middleware';
import { allowRoles } from '../middleware/role.middleware';

const router = Router();

// ✅ Get all users (Admin only)
router.get('/allUsers', verifyToken, allowRoles('ADMIN'), userController.getAllUsers);

// ✅ Get single user
router.get('/users/:id', verifyToken, userController.getUserById);

// ✅ Update user
router.put('/users/:id', verifyToken, userController.updateUSer);

// ✅ Delete user (Admin only)
router.delete('/users/:id', verifyToken, allowRoles('ADMIN'), userController.deleteUSer);

// ✅ Current logged-in user
router.get('/me', verifyToken, userController.getCurrentUser);

export default router;