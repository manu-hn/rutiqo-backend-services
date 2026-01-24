import { config } from "dotenv";

config();

import express from "express";
import cors from "cors";
import { connectDb } from "./config/db";
import AuthRouter from "./routes/user-auth.routes";
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", AuthRouter)


connectDb().then(() => {


  app.listen(PORT, () => {
    console.log(`Auth Service is running on port ${PORT}`);
  });

}).catch((err: any) => { console.log("Database connection failed", err) });
