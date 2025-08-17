"use client";

import Link from "next/link";

export default function SignupDisabled() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm shadow-xl p-8 text-center border border-slate-600/50">
        <div className="text-yellow-400 text-4xl mb-4">🚫</div>
        <h2 className="text-2xl font-bold text-white mb-4">
          Account Registration Unavailable
        </h2>
        <p className="text-slate-300 mb-6">
          New user registrations are currently disabled.
        </p>

        <div className="space-y-4 mb-6">
          <p className="text-slate-400 text-sm">
            We're not accepting new user registrations at this time. If you
            already have an account, please try signing in.
          </p>

          <p className="text-slate-500 text-xs">
            If you believe you should have access or need assistance, please
            contact your administrator.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/api/auth/login"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95"
          >
            Try Sign In
          </Link>
          <Link
            href="/"
            className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
