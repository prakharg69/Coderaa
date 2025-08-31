import { z } from "zod";
import userModel from "../modules/User.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {tokenMaker} from "../lib/Tokenmaker.js"
// Define Zod schema
const signupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signup = async (req, res) => {
  console.log("Request body:", req.body);

  try {
    // Validate request body
    const validatedData = signupSchema.safeParse(req.body);
   
    const {name,email,password}=validatedData.data;
    const existingUser = await userModel.findOne({email});
    if(existingUser){
       return res.status(401).json({ success: false, message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const user = new userModel({name ,email,password:hashedPassword});
    await user.save();
    tokenMaker(user,res);
      return res.json({ success: true, message: "User Registered Successfully" });

  } catch (err) {
    if (err instanceof z.ZodError) {
    
      return res.status(400).json({
        success: false,
        errors: err.errors, 
      });
    }

    // Catch any other server errors
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
