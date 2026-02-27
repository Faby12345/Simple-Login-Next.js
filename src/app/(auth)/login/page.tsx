import { LoginForm } from "@/features/auth/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="border p-8 rounded-lg shadow-md w-full max-w-md flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-2">Sign In</h1>
                <p className="text-gray-500 mb-6 text-sm">Join to start signing petitions.</p>

                <LoginForm />

                <div className="mt-6 text-sm">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-blue-600 hover:underline">
                        SignUp here
                    </Link>
                </div>
            </div>
        </main>
    );
}