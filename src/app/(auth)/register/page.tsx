import { RegisterForm } from "@/features/auth/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <div className="border p-8 rounded-lg shadow-md w-full max-w-md flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-2">Create an Account</h1>
                <p className="text-gray-500 mb-6 text-sm">Join to start signing petitions.</p>

                <RegisterForm />

                <div className="mt-6 text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 hover:underline">
                        Log in here
                    </Link>
                </div>
            </div>
        </main>
    );
}