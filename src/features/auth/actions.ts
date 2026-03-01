"use server";

import { signIn , signOut} from "@/lib/auth/auth"

import { prisma } from "@/lib/db/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";
import {AuthError} from "next-auth";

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


export async function loginAction(
    prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirectTo: "/",
        });

        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Invalid email or password" };
                default:
                    return { error: "Authentication error" };
            }
        }

        throw error; // don't swallow real system errors
    }
}

export async function logoutAction() {
    try {
        await signOut({redirect: false});

    }
    catch (error) {
        console.error("Error during logout:", error);
        return {error: "An error occurred during logout"};
    }
    redirect("/login");
}