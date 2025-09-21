"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <SignUp
        appearance={{
          elements: {
            formButtonPrimary: "bg-green-500 hover:bg-green-600 text-white",
          },
        }}
        afterSignUpUrl="/dashboard"
        signInUrl="/login"
      />
    </div>
  );
}
