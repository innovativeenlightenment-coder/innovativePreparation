"use client";

import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <SignIn
        appearance={{
          elements: {
            formButtonPrimary: "bg-blue-500 hover:bg-blue-600 text-white",
          },
        }}
        afterSignInUrl="/dashboard"
        signUpUrl="/signup"
      />
    </div>
  );
}
