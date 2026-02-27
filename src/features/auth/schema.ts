/**
 * HERE IS THE "CONTRACT" FILE*/

import {z} from 'zod'

export const loginSchema = z.object({
    email: z.string().email("invalid email format!"),
    password: z.string().min(6, "Password must be at least 6 characters long!")
})

//The DTO returend by our server
export type ActionState = {
    error? : string,
    success?: string,
}