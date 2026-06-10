import { Router } from "express";
import *  as authController from "../Controller/user.controller.js"
import authMiddleware from "../Middleware/auth.middleware.js";
const authRouter = Router()

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.post("/logout", authController.logout);
authRouter.post("/refresh-token", authController.refreshAccessToken);
authRouter.get("/get-me", authMiddleware, authController.getMe);
authRouter.delete("/delete-me", authMiddleware, authController.deleteMe);

export default authRouter;
