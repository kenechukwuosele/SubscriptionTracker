import mongoose from "mongoose";
import {DB_URL, NODE_ENV} from "../config/env.js";


if (!DB_URL) {
    throw new Error("DB_URL is not defined in the environment variables.");
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log(`Connected to MongoDB in ${NODE_ENV} mode`);      
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with failure
        }
}

export default connectToDatabase;



