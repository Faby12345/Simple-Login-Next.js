"use client"; // Marks the boundary: this code ships to the browser

import { useActionState } from "react";
import { regiseterAction} from "@/features/auth/actions";

export function RegisterForm() {
    // useActionState connects our React UI to the Next.js Server Action
    const [state, formAction, isPending] = useActionState(regiseterAction, {});

    return (
        <form action={formAction} className="flex flex-col gap-4 w-full max-w-sm">
            {/* Display errors returned from our DTO */}
            {state.error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-sm">
                    {state.error}
                </div>
            )}

            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input
                    id="email" name="email" type="email" required
                    className="border rounded p-2 text-white"
                    placeholder="you@example.com"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <input
                    id="password" name="password" type="password" required minLength={6}
                    className="border rounded p-2 text-white"
                    placeholder="••••••••"
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
                {isPending ? "Creating Account..." : "Sign Up"}
            </button>
        </form>
    );
}