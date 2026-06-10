import jwt from "jsonwebtoken";
import config from "../config/config.js";
import userModel from "../Models/user.model.js";

export default async function authMiddleware(req, res, next) {
      try {
            const authHeader = req.headers.authorization;

            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                  return res.status(401).json({
                        message: "Access token is required",
                  });
            }

            const token = authHeader.split(" ")[1];
            const decoded = jwt.verify(token, config.JWT_SECRET);
            const user = await userModel.findById(decoded.id).select("-password");

            if (!user) {
                  return res.status(404).json({
                        message: "User not found",
                  });
            }

            req.user = user;
            next();
      } catch (error) {
            return res.status(401).json({
                  message: "Invalid or expired token",
                  error: error.message,
            });
      }
}
