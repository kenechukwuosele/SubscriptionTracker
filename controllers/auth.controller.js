import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { jwt_secret_key, JWT_expires_in } from "../config/env.js";

export const signUp = async (req, res, ) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      const missing = [];
      if (!name) missing.push("User Name");
      if (!email) missing.push("Email");
      if (!password) missing.push("Password");
      throw new Error(`${missing.join(", ")} is required`);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save({ session });

    const token = jwt.sign({ userId: newUser._id }, jwt_secret_key, {
      expiresIn: JWT_expires_in,
    });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: {
        user: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          password: newUser.password,
          createdAt: newUser.createdAt,
          updatedAt: newUser.updatedAt,
          __v: newUser.__v, // optional: mongoose internal version key
        },
        token,
      },
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ success: false, error: error.message });
  }
};

export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error("invalid password");
      error.statusCode = 401; //401 = unauthorised
      throw error;
    }

    const token = jwt.sign({ userId: user._id }, jwt_secret_key, {
      expiresIn: JWT_expires_in,
    });

    res.status(200).json({
        success:true,
        message: 'User signed in successfully',
        data:{
            token,
            user,
        }
    });


  } catch (error) {
    next(error);
  }
};
