"use client";

import { useState } from "react";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function AuthButtons() {
  const [active, setActive] = useState<"signIn" | "signUp" | null>(null);

  const baseClass =
    "px-4 py-2 rounded-md text-sm font-medium border transition-colors duration-150";
  const defaultClass =
    "border-gray-300 text-gray-700 bg-transparent dark:border-gray-600 dark:text-gray-300";
  const activeClass =
    "border-white bg-white text-black dark:border-white dark:bg-white dark:text-black";

  return (
    <SignedOut>
      <div className="flex items-center gap-2">
        <SignInButton mode="modal">
          <button
            className={`${baseClass} ${active === "signIn" ? activeClass : defaultClass}`}
            onMouseDown={() => setActive("signIn")}
            onMouseUp={() => setActive(null)}
            onMouseLeave={() => setActive(null)}
          >
            Sign In
          </button>
        </SignInButton>
        <SignUpButton mode="modal">
          <button
            className={`${baseClass} ${active === "signUp" ? activeClass : defaultClass}`}
            onMouseDown={() => setActive("signUp")}
            onMouseUp={() => setActive(null)}
            onMouseLeave={() => setActive(null)}
          >
            Sign Up
          </button>
        </SignUpButton>
      </div>
    </SignedOut>
  );
}
