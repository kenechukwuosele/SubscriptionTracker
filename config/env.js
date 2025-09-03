import {config} from "dotenv";




config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const {
    PORT, 
    NODE_ENV, 
    DB_URL,
    jwt_secret_key,
    JWT_expires_in
    } = process.env;



