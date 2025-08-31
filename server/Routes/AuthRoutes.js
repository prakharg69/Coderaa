import express from "express"
import {signup} from "../controller/authcontroller.js"
const authRouter = express.Router();

authRouter.post("/signup",signup)

export default authRouter;