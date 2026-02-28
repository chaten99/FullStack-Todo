import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import sendResponse from '../utils/sendResponse.js';
import { env } from '../config/env.js';

const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if(!token) return sendResponse(res, 401, false, "Not authorized");

        const decoded = jwt.verify(token, env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select("-password");
        next();
    } catch (error) {
        return sendResponse(res, 401, false, "Token failed");
    }
}

export default protect;