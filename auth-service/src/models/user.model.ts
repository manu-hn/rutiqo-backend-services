import {Schema, model, } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"; 
import { IUser } from "../utils/types";

const UserSchema= new Schema({
    firstName : {
        type : String,
        required : true,
    },
    lastName : {
        type : String,
        required : true,
    },
    mobileNumber : {
        type : Number,
        required :true
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    },
    profilePhoto : {
        type : String,
    }
},{
    timestamps : true
});



const UserSchemaModel = model("users", UserSchema);

export default UserSchemaModel;