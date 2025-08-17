"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const description = searchParams.get("description");

  const getErrorMessage = (
    error: string | null,
    description: string | null
  ) => {
    switch (error) {
      case "access_denied":
        return {
          title: "Access Denied",
          message:
            description ||
            "You do not have permission to access this application.",
          icon: "🚫",
        };
      case "unauthorized":
        return {
          title: "Unauthorized",
          message:
            "Your session has expired or you are not authorized to access this resource.",
          icon: "🔒",
        };
      case "server_error":
        return {
          title: "Server Error",
          message: "An error occurred on our servers. Please try again later.",
          icon: "⚠️",
        };
      default:
        return {
          title: "Authentication Error",
          message:
            description ||
            "An error occurred during the authentication process.",
          icon: "❌",
        };
    }
  };

  const { title, message, icon } = getErrorMessage(error, description);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm shadow-xl p-8 text-center border border-slate-600/50">
        <div className="text-4xl mb-4">{icon}</div>
        <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
        <p className="text-slate-300 mb-6">{message}</p>

        {error && (
          <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 p-3 mb-6">
            <p className="text-xs text-slate-400 font-mono">Error: {error}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/api/auth/login"
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-3 px-6 transition-all duration-200 transform hover:scale-105"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 transition-all duration-200 transform hover:scale-105"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AuthError() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
          <div className="text-center text-white">Loading...</div>
        </div>
      }
    >
      <ErrorContent />
    </Suspense>
  );
}
