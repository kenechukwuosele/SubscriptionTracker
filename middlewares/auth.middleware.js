import jwt from "jsonwebtoken";
import { jwt_secret_key } from "../config/env.js";
import User from "../models/user.model.js"; // Make sure this path is correct

const authorize = async (req, res, next) => {
  try {
    let token;

    // Check if Authorization header starts with 'Bearer'
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
        
      // Split by space, not ''
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, jwt_secret_key);

    // Find user and attach to request
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    req.user = user;
    next(); // Continue to next middleware/controller
  } catch (error) {
    res.status(401).json({
      message: "Unauthorized",
      error: error.message,
    });
  }
};

export default authorize;
