import express from "express"
import dotenv from "dotenv"
import authRouter from "./Routes/AuthRoutes.js";
import { ConnectDb } from "./lib/DB.js";
dotenv.config()

const app = express()
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hello");
})
app.use("/api/auth", authRouter);
const PORT = process.env.PORT || 1000
const startServer = async () => {
  try {
    await ConnectDb(); // Ensure DB is connected first
    app.listen(PORT, () => {
      console.log("Server started at",`http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to DB:", err);
    process.exit(1); // Exit if DB connection fails
  }
};

startServer();