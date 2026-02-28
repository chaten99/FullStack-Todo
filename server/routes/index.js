import { Router } from "express";
import authRoutes from "./authRoutes.js";
import todoRoutes from "./todoRoutes.js";
const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/todo', todoRoutes);

export default routes;