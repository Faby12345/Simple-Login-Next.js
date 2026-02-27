"use server";

import { prisma } from "@/lib/db/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";

// the input DTO contract
const RegisterSchema = z.object({
    email: z.string().email("Invalid email format!"),
    password: z.string().min(6, "Password must be at least 6 characters long!")
})

// the output DTO contract

export type ActionState = {
    error? : string,
    success?: boolean,
}

/** THE CONTROLLER METHOD */
export async function regiseterAction(
    prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    // get the data + validate them
    const rawData = Object.fromEntries(formData.entries());
    const parsed = RegisterSchema.safeParse(rawData);


    if (!parsed.success)
        return {error: parsed.error.message};

    const {email, password} = parsed.data;

    try {
        /** Buissnes logic*/

        // 1. prevent duplicate email
        const existingUser = await prisma.user.findUnique({where: {email}});
        if(existingUser)
            return {error: "Email already in use!"};

        // 2. hash the password and save to. neon database
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.create(
            {
                data: {
                    email,
                    passwordHash: hashedPassword
                }
            }
        );
    } catch (error) {
        console.error("Error during registration:", error);
        return {error: "An error occurred during registration in data base"};
    }
    // D. Success Response (Triggers HTTP 303 Redirect)
    // Note: redirect() throws an internal error to stop execution,
    // so it MUST be outside the try/catch block.
    redirect("/login");
}