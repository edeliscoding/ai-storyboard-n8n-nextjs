import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import AuthButtons from "./components/AuthButtons";

export default async function HomePage() {
  const { userId } = await auth();
  console.log("HomePage userId:", userId);

  return (
    <main className="min-h-screen bg-gray-50 flex items-start justify-center p-8">
      <div className="w-full max-w-4xl">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">AI Story Dashboard</h1>
            <p className="text-sm text-gray-600">
              Generate AI stories and view them in your dashboard.
            </p>
          </div>

          {/* <div>
            <AuthButtons />
          </div> */}
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <Link
            href="/generate"
            className="block p-6 bg-white border rounded-lg hover:shadow transition"
          >
            <h2 className="text-xl font-semibold">Generate a Story</h2>
            <p className="mt-2 text-sm text-gray-600">
              Create a new story — this will send your prompt to n8n for AI generation.
            </p>
          </Link>

          <Link
            href="/dashboard"
            className="block p-6 bg-white border rounded-lg hover:shadow transition"
          >
            <h2 className="text-xl font-semibold">Your Dashboard</h2>
            <p className="mt-2 text-sm text-gray-600">
              View stories generated for your account (server-rendered from Neon via Prisma).
            </p>
            {userId ? (
              <p className="mt-3 text-sm text-green-600">Signed in</p>
            ) : (
              <p className="mt-3 text-sm text-gray-400">Sign in to see your stories</p>
            )}
          </Link>
        </section>

        <footer className="mt-10 text-sm text-gray-500">
          <p>
            Tech: Next.js (App Router), Clerk auth, Prisma + Neon Postgres, n8n webhook.
          </p>
        </footer>
      </div>
    </main>
  );
}
