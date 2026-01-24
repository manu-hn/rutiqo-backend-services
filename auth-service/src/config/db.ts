import { config } from "dotenv";
config();
import {connect} from "mongoose";

export const connectDb = async ()=>{
  try {
      const URL : string = process.env.MONGO_URL || "";

    await connect(URL);
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Database connection failed", error);
  }
}

