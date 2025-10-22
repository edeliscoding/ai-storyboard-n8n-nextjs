"use client";
import { SignInButton, SignedIn, SignedOut, UserButton, SignOutButton } from "@clerk/nextjs";

export default function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <SignedOut>
        <SignInButton>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <div className="flex items-center gap-2">
          <UserButton />
          {/* Optional Sign out button (client-only): */}
          <SignOutButton>
            <button className="px-3 py-1 border rounded text-sm">Sign out</button>
          </SignOutButton>
        </div>
      </SignedIn>
    </div>
  );
}
