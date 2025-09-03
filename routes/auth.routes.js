import {Router} from 'express';
import { signUp, signIn } from '../controllers/auth.controller.js';


const authRouter = Router();


// Authentication routes

//path api/v1/auth/signUp
authRouter.post('/signUp',signUp);


//path api/v1/auth/signIn   
authRouter.post('/signIn', signIn);


//path api/v1/auth/signOut
// authRouter.post('/signOut', signOut);

export default authRouter;




