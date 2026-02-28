import { Router } from "express";
import { login, logout, signup, updateProfile, checkAuth } from "../controllers/authController.js";
import upload from '../middlewares/uploadMiddleware.js'
import protect from "../middlewares/authMiddleware.js";
const authRoutes = Router();

authRoutes.post('/signup', signup);
authRoutes.post('/login', login);
authRoutes.put('/update-profile', protect, upload.single("avatar"), updateProfile);
authRoutes.post('/logout', logout);
authRoutes.get('/me', protect ,checkAuth);

export default authRoutes;