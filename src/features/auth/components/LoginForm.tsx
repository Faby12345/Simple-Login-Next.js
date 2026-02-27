"use client"

import { useActionState } from "react"
import { loginAction } from "@/features/auth/actions"

export function LoginForm() {
    const [state, formAction, isPending] = useActionState(loginAction, {})

    return (
        <form action={formAction} className="flex flex-col gap-4 w-full max-w-sm">
            {state.error && <div>{state.error}</div>}

            <input className="border rounded p-2 text-white" name="email" type="email" required/>
            <input className="border rounded p-2 text-white" name="password" type="password" required />

            <button type="submit" disabled={isPending}>
                {isPending ? "Signing in..." : "Sign in"}
            </button>
        </form>
    )
}