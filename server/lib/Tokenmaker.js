import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
export const tokenMaker = async (user, res) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    maxAge: 604800000,
  });
  console.log("tokenMade:",token);
};
