import userModel from "../Models/user.model.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import crypto from "crypto";

function hashPassword(password) {
      return crypto
            .createHash("sha256")
            .update(password)
            .digest("hex");
}

function createAccessToken(userId) {
      return jwt.sign(
            { id: userId },
            config.JWT_SECRET,
            { expiresIn: "15m" }
      );
}

function createRefreshToken(userId) {
      return jwt.sign(
            { id: userId },
            config.REFRESH_TOKEN_SECRET,
            { expiresIn: "7d" }
      );
}

function getRefreshCookieOptions() {
      return {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
      };
}

export async function register(req, res, next){
      try{
            const { username, email, password } = req.body;

            if(!username || !email || !password){
                  return res.status(400).json({
                        message: "Username, email and password are required"
                  });
            }

            const isAlreadyRegister = await userModel.findOne({
                  $or:[
                        { username },
                        { email: email.toLowerCase() }
                  ]
            });

            if(isAlreadyRegister){
                  return res.status(409).json({
                        message:"Username or email is already registered"
                  });
            }

            const hashedPassword = hashPassword(password);

            const createdUser = await userModel.create({
                  username,
                  email: email.toLowerCase(),
                  password: hashedPassword
            });

            const accessToken = createAccessToken(createdUser._id);
            const refreshToken = createRefreshToken(createdUser._id);

            res.cookie("refreshToken", refreshToken, getRefreshCookieOptions());

            return res.status(201).json({
                  message:"User registered successfully",
                  user:{
                        id: createdUser._id,
                        username: createdUser.username,
                        email: createdUser.email,
                  },
                  accessToken
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}
// Login
export async function login(req, res, next) {
      try {
            const { email, username, password } = req.body;

            if((!email && !username) || !password) {
                  return res.status(400).json({
                        message: "Email or username and password are required"
                  });
            }

            const user = await userModel.findOne({
                  $or: [
                        ...(email ? [{ email: email.toLowerCase() }] : []),
                        ...(username ? [{ username }] : [])
                  ]
            });

            if(!user) {
                  return res.status(404).json({
                        message: "User not found"
                  });
            }

            const hashedPassword = hashPassword(password);

            if(user.password !== hashedPassword) {
                  return res.status(401).json({
                        message: "Invalid credentials"
                  });
            }

            const accessToken = createAccessToken(user._id);
            const refreshToken = createRefreshToken(user._id);

            res.cookie("refreshToken", refreshToken, getRefreshCookieOptions());

            return res.status(200).json({
                  message: "Login successful",
                  user: {
                        id: user._id,
                        username: user.username,
                        email: user.email
                  },
                  accessToken
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}

function getRefreshTokenFromRequest(req) {
      return req.cookies?.refreshToken || null;
}

// Logout 
export async function logout(req, res) {
      res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
      });

      return res.status(200).json({
            message: "Logout successful"
      });
}

export async function refreshAccessToken(req, res) {
      try {
            const refreshToken = getRefreshTokenFromRequest(req);

            if (!refreshToken) {
                  return res.status(401).json({
                        message: "Refresh token is required"
                  });
            }

            const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

            const user = await userModel.findById(decoded.id).select("-password");

            if (!user) {
                  return res.status(404).json({
                        message: "User not found"
                  });
            }

            const newAccessToken = createAccessToken(user._id);
            const newRefreshToken = createRefreshToken(user._id);

            res.cookie("refreshToken", newRefreshToken, getRefreshCookieOptions());

            return res.status(200).json({
                  message: "Access token refreshed successfully",
                  accessToken: newAccessToken,
                  user: {
                        id: user._id,
                        username: user.username,
                        email: user.email
                  }
            });
      } catch (error) {
            return res.status(401).json({
                  message: "Invalid or expired refresh token",
                  error: error.message
            });
      }
}

export async function getMe(req, res){
      return res.status(200).json({
            message:"User found successfully",
            user: req.user
      });
}

export async function deleteMe(req, res, next){
      try{
            const deletedUser = await userModel.findByIdAndDelete(req.user._id);

            if(!deletedUser){
                  return res.status(404).json({
                        message: "User not found"
                  });
            }

            res.clearCookie("refreshToken", {
                  httpOnly: true,
                  secure: process.env.NODE_ENV === "production",
                  sameSite: "strict"
            });

            return res.status(200).json({
                  message: "User deleted successfully",
                  user: {
                        id: deletedUser._id,
                        username: deletedUser.username,
                        email: deletedUser.email,
                  }
            });
      } catch (error) {
            error.status = 500;
            next(error);
      }
}
