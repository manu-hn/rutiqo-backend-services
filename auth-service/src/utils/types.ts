import { Document } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  mobileNumber: number;
  email: string;
  password: string;
  profilePhoto?: string;
}
