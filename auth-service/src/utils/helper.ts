import bcrypts from "bcryptjs";
import zod from "zod";
export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypts.genSalt(10);
    const hash = await bcrypts.hash(password, salt);
    return hash;
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
    return await bcrypts.compare(password, hashedPassword);
}


export const UserRegistrationSchema = zod.object({
    firstName: zod
        .string()
        .trim()
        .min(4),

    lastName: zod
        .string()
        .trim()
        .min(1),

    email: zod
        .string()
        .trim()
        .toLowerCase()
        .email(),

    password: zod
        .string()
        .min(6),

    mobileNumber: zod
        .string()
        .trim()
        .regex(/^\d{10}$/, "Invalid mobile number"),

    profilePhoto: zod
        .string()
        .url()
        .optional()
});
