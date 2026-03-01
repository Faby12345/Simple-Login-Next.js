// @/features/auth/ui/UserProfile.tsx
import { auth } from "@/lib/auth/auth"
export async function ProfilePage() {
    const session = await auth();

    if (!session?.user) return null;

    return (
        <div className="bg-gray-100 p-4 border-b">
            <p className="text-sm font-medium">
                Logged in as: <span className="text-blue-600">{session.user.email}</span>
            </p>
        </div>
    );
}