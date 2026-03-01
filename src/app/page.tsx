import Link from "next/link";
import { auth} from "@/lib/auth/auth";
import {redirect} from "next/navigation";
import LogOutButton from "@/features/auth/components/LogOutButton";

type Petition = {
    id: string;
    title: string;
    description: string;
    signatureCount: number;
    goal: number;
};

const featuredPetition: Petition = {
    id: "1",
    title: "Save the Green Park from Commercial Development",
    description:
        "Our city plans to replace the only green space in the district with a commercial complex. Join us in protecting this public space for future generations.",
    signatureCount: 7423,
    goal: 10000,
};

const trendingPetitions: Petition[] = [
    {
        id: "2",
        title: "Reduce University Tuition Fees",
        description: "Make higher education more accessible for everyone, regardless of financial background.",
        signatureCount: 3120,
        goal: 5000,
    },
    {
        id: "3",
        title: "Improve Public Transportation",
        description: "More buses, better schedules, and reliable service for all commuters.",
        signatureCount: 1890,
        goal: 3000,
    },
    {
        id: "4",
        title: "Ban Single-Use Plastics in the City",
        description: "Protect the environment and reduce waste in our oceans and streets.",
        signatureCount: 5280,
        goal: 8000,
    },
];

function ProgressBar({
                         current,
                         goal,
                         color = "emerald"
                     }: {
    current: number;
    goal: number;
    color?: "emerald" | "blue" | "violet"
}) {
    const percent = Math.min((current / goal) * 100, 100);
    const colorClasses = {
        emerald: "bg-emerald-500",
        blue: "bg-blue-500",
        violet: "bg-violet-500",
    };

    return (
        <div className="space-y-2">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                    className={`h-full rounded-full ${colorClasses[color]} transition-all duration-700 ease-out`}
                    style={{ width: `${percent}%` }}
                />
            </div>
            <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-gray-900">
          {current.toLocaleString()} signed
        </span>
                <span className="text-gray-500">
          Goal: {goal.toLocaleString()}
        </span>
            </div>
        </div>
    );
}



export default async function HomePage() {

    const session = await auth();
    if(!session?.user)
        redirect("/login");

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-gray-900">PetitionHub</span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
                        >
                            Sign In
                        </Link>
                        <Link
                            href="/create"
                            className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 hover:shadow-lg hover:shadow-gray-900/20"
                        >
                            Start a Petition
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 to-white pb-20 pt-16">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-100/50 blur-3xl" />
                </div>

                <div className="mx-auto max-w-4xl px-6">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-800">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
                        Featured Campaign
                    </div>

                    <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        {featuredPetition.title}
                    </h1>

                    <p className="mb-8 max-w-2xl text-lg leading-relaxed text-gray-600">
                        {featuredPetition.description}
                    </p>

                    <div className="mb-8 max-w-xl rounded-2xl bg-white p-6 shadow-xl shadow-gray-200/50">
                        <ProgressBar
                            current={featuredPetition.signatureCount}
                            goal={featuredPetition.goal}
                            color="emerald"
                        />
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            href={`/petitions/${featuredPetition.id}`}
                            className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/25"
                        >
                            Sign the Petition
                            <svg
                                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                        <button className="inline-flex items-center gap-2 rounded-full border-2 border-gray-200 bg-white px-6 py-4 font-medium text-gray-700 transition hover:border-gray-300 hover:bg-gray-50">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            Share
                        </button>
                      <LogOutButton/>
                    </div>
                </div>
            </section>

            {/* Trending Section */}
            <section className="bg-gray-50/50 py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <div className="mb-12 flex items-end justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900">Trending Petitions</h2>
                            <p className="mt-2 text-gray-600">Join thousands of others making a difference</p>
                        </div>
                        <Link
                            href="/explore"
                            className="hidden text-sm font-medium text-emerald-600 transition hover:text-emerald-700 sm:block"
                        >
                            View all petitions →
                        </Link>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {trendingPetitions.map((petition, index) => (
                            <article
                                key={petition.id}
                                className="group relative flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/50"
                            >
                                <div className="mb-4 flex items-start justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-sm font-bold text-gray-600">
                    0{index + 2}
                  </span>
                                    <span className="text-xs font-medium text-gray-400">
                    {Math.round((petition.signatureCount / petition.goal) * 100)}% funded
                  </span>
                                </div>

                                <h3 className="mb-3 text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                                    {petition.title}
                                </h3>

                                <p className="mb-6 flex-grow text-sm leading-relaxed text-gray-600">
                                    {petition.description}
                                </p>

                                <div className="mb-4">
                                    <ProgressBar
                                        current={petition.signatureCount}
                                        goal={petition.goal}
                                        color="blue"
                                    />
                                </div>

                                <Link
                                    href={`/petitions/${petition.id}`}
                                    className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 transition hover:gap-2"
                                >
                                    View Petition
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </article>
                        ))}
                    </div>

                    <div className="mt-8 text-center sm:hidden">
                        <Link
                            href="/explore"
                            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600"
                        >
                            View all petitions →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="border-y border-gray-100 bg-white py-12">
                <div className="mx-auto max-w-6xl px-6">
                    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                        {[
                            { value: "50K+", label: "Active Petitions" },
                            { value: "2.5M", label: "Signatures" },
                            { value: "89%", label: "Success Rate" },
                            { value: "150+", label: "Countries" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative overflow-hidden bg-gray-900 py-24">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/3 rounded-full bg-emerald-600/20 blur-3xl" />
                    <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/3 rounded-full bg-blue-600/10 blur-3xl" />
                </div>

                <div className="mx-auto max-w-3xl px-6 text-center">
                    <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
                        Ready to Create Change?
                    </h2>
                    <p className="mb-10 text-lg text-gray-400">
                        Join millions of people who are using PetitionHub to make their voices heard and create real impact in their communities.
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Link
                            href="/create"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-600/25"
                        >
                            Start Your Petition
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </Link>
                        <Link
                            href="/how-it-works"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-700 bg-gray-800/50 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-gray-800"
                        >
                            Learn How It Works
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 bg-white py-12">
                <div className="mx-auto max-w-6xl px-6">
                    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <span className="text-lg font-bold text-gray-900">PetitionHub</span>
                        </div>
                        <div className="flex gap-8 text-sm text-gray-600">
                            <Link href="/about" className="hover:text-gray-900">About</Link>
                            <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
                            <Link href="/terms" className="hover:text-gray-900">Terms</Link>
                            <Link href="/contact" className="hover:text-gray-900">Contact</Link>
                        </div>
                        <p className="text-sm text-gray-500">
                            © 2026 PetitionHub. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}