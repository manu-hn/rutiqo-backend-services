import UserSchemaModel from "../models/user.model";
import { Request, Response } from 'express';
import { hashPassword, UserRegistrationSchema, tokenGenerator, comparePassword } from "../utils/helper";


export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await UserSchemaModel.findOne({ email });
        
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const token = await tokenGenerator(user!.id);
        const isPasswordValid = await comparePassword(password, user?.password!);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const { password: hashed, ...rest } = user;
        res.cookie("auth_token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000)
        });
        return res.status(200).json({ message: "Login successful", data: rest, });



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