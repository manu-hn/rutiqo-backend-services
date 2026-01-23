import { config } from "dotenv";
config();
import {connect} from "mongoose";

const connectDb = async ()=>{
    await connect(process.env.MONGO_URL!);
    console.log("Database connected successfully");
}

module.exports = connectDb;