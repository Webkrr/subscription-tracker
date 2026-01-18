import { Router } from "express";
import { signUp, signin, signOut } from "../controllers/auth.controller.js"; 

const authRouter = Router();

authRouter.post("/sign-up", signUp);

authRouter.post("/sign-in", signin);

authRouter.post("/sign-out", signOut); 


export default authRouter;
