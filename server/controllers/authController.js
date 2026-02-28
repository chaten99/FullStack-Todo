import User from "../models/User.js";
import bcrypt from "bcryptjs";
import sendResponse from "../utils/sendResponse.js";
import generateToken from "../utils/generateToken.js";
import setAuthCookie from "../utils/setAuthCookie.js";
import cloudinary from '../config/cloudinary.js';
import streamifier from "streamifier";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return sendResponse(res, 400, false, "All fields are required");

    const userExists = await User.findOne({ email });
    if (userExists) return sendResponse(res, 400, false, "User already exists");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id);
    setAuthCookie(res, token);

    return sendResponse(res, 200, true, "Signup successfully", { user });
  } catch (error) {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return sendResponse(res, 400, false, "All fields are required");

    const user = await User.findOne({ email });
    if (!user) return sendResponse(res, 400, false, "Invalid Credentials");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return sendResponse(res, 400, false, "Invalid Credentials");

    const token = generateToken(user._id);
    setAuthCookie(res, token);
    return sendResponse(res, 200, true, "Login successfully", { user });
  } catch (error) {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return sendResponse(res, 200, true, "Logged out successfully");
  } catch (error) {
    return sendResponse(res, 500, false, "Internal server error");
  }
};

export const checkAuth = async (req, res) => {
  return sendResponse(res, 200, true, "User fetched", { user: req.user });
};

export const updateProfile = async (req, res) => {
  try {
    const { name, nickname } = req.body;
    let avatarUrl;
    
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const cld_upload_stream = cloudinary.uploader.upload_stream(
          { folder: "users" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(cld_upload_stream);
      });
      avatarUrl = result.secure_url;
    }
    console.log(avatarUrl);
    const updateData = { name, nickname };
    if (avatarUrl) updateData.avatar = avatarUrl;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) return sendResponse(res, 404, false, "User not found");

    return sendResponse(res, 200, true, "Profile updated successfully", {
      user: updatedUser,
    });
  } catch (error) {
    return sendResponse(res, 500, false, "Internal server error");
  }
};