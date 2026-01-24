import bcrypts from "bcryptjs";

export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypts.genSalt(10);
    const hash = await bcrypts.hash(password, salt);
    return hash;
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
    return await bcrypts.compare(password, hashedPassword);
}