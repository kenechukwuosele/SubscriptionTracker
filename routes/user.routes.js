import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";


const userRouter = Router();

userRouter.get("/", authorize, getUsers); // ✅ GET /api/v1/users
userRouter.get("/:id",authorize, getUser); // ✅ GET /api/v1/users/:id

userRouter.post("/", (req, res) => res.send({ title: 'create user' }));
userRouter.patch("/", (req, res) => res.send({ title: 'update specific user field' }));
userRouter.put("/:id", (req, res) => res.send({ title: 'update all user fields' }));
userRouter.delete("/:id", (req, res) => res.send({ title: 'delete user' }));

export default userRouter;
