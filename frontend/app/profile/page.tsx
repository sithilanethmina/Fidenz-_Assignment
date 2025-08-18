"use client";
import Image from "next/image";
import { useUser } from "@auth0/nextjs-auth0";
import Link from "next/link";
import WeatherLoader from "../loaders/loader";

export default function Profile() {
  const { user, isLoading, error } = useUser();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <WeatherLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-slate-600/50">
          <div className="text-red-400 text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Error Loading Profile
          </h2>
          <p className="text-slate-300 mb-6">{error.message}</p>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-slate-600/50">
          <div className="text-blue-400 text-4xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-white mb-4">Not Logged In</h2>
          <p className="text-slate-300 mb-6">
            Please log in to view your profile.
          </p>
          <a
            href="/auth/login"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95"
          >
            Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="relative z-10 px-4 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center text-slate-300 hover:text-white transition-colors mb-6 sm:mb-8"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Weather
          </Link>

          {/* Profile Card */}
          <div className="bg-slate-800/50 backdrop-blur-sm shadow-xl border border-slate-600/50 overflow-hidden">
            {/* Header */}
            <div className="bg-slate-700/30 px-4 sm:px-6 lg:px-8 py-6 border-b border-slate-600/50">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                {user.picture ? (
                  <Image
                    src={user.picture}
                    alt={user.name || "Profile"}
                    width={96}
                    height={96}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-slate-600 flex-shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold flex-shrink-0">
                    {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                  </div>
                )}
                <div className="text-center sm:text-left min-w-0 flex-1">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white truncate">
                    {user.name || "User"}
                  </h1>
                  <p className="text-slate-300 text-sm sm:text-base break-all sm:break-normal">
                    {user.email}
                  </p>
                  {user.nickname && user.nickname !== user.name && (
                    <p className="text-slate-400 text-sm mt-1">
                      @{user.nickname}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {/* Profile Information Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Profile Information
                  </h3>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Full Name
                    </label>
                    <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base">
                      {user.name || "Not provided"}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Email Address
                    </label>
                    <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base break-all">
                      {user.email || "Not provided"}
                    </div>
                  </div>

                  {user.nickname && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Username
                      </label>
                      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base">
                        {user.nickname}
                      </div>
                    </div>
                  )}

                  {/* Email Verification Status */}
                  {user.email_verified !== undefined && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Email Status
                      </label>
                      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white flex items-center text-sm sm:text-base">
                        {user.email_verified ? (
                          <>
                            <svg
                              className="w-5 h-5 text-green-400 mr-2 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            Verified
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                              />
                            </svg>
                            Pending Verification
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Account Details Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-purple-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    Account Details
                  </h3>

                  {user.sub && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        User ID
                      </label>
                      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white font-mono text-xs sm:text-sm break-all">
                        {user.sub}
                      </div>
                    </div>
                  )}

                  {user.updated_at && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Last Updated
                      </label>
                      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base">
                        {new Date(user.updated_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  )}

                  {/* Account Provider */}
                  {user.sub && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-2">
                        Account Provider
                      </label>
                      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base flex items-center">
                        <svg
                          className="w-5 h-5 mr-2 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {user.sub.startsWith("auth0|")
                          ? "Auth0"
                          : user.sub.startsWith("google-oauth2|")
                            ? "Google"
                            : user.sub.startsWith("github|")
                              ? "GitHub"
                              : "OAuth Provider"}
                      </div>
                    </div>
                  )}

                  {/* Session Info */}
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Session Status
                    </label>
                    <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/30 px-4 py-3 text-white text-sm sm:text-base flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Active Session
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-slate-600/50">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95 text-center text-sm sm:text-base"
                  >
                    Back to Weather
                  </Link>
                  <a
                    href="/auth/logout"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 transition-all duration-200 transform active:scale-95 text-center text-sm sm:text-base"
                  >
                    Sign Out
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
