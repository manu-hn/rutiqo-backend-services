import UserSchemaModel from "../models/user.model";
import { Request, Response } from 'express';
import { hashPassword, UserRegistrationSchema } from "../utils/helper";


export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await UserSchemaModel.findOne({ email });

    } catch (error) {
        res.status(400).json({ message: "Something Went Wrong", error: error });
    }
}

export const registerUser = async (req: Request, res: Response) => {
    try {
        const result = UserRegistrationSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: result.error.flatten().fieldErrors
            });
        }

        const { firstName, lastName, mobileNumber, email, password, profilePhoto } = req.body;

        const existingUser = await UserSchemaModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }
        const hashed = await hashPassword(password);

        const newUser = new UserSchemaModel({
            firstName,
            lastName,
            mobileNumber,
            email,
            password: hashed,
            profilePhoto
        });

        await newUser.save();


        res.status(201).json({ message: "User registered successfully", });


    } catch (error) {
        res.status(400).json({ message: "Something Went Wrong", error: error });

    }
}