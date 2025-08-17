"use client";

import { useUser } from "@auth0/nextjs-auth0";
import Link from "next/link";
import WeatherLoader from "../loaders/loader";

export default function Profile() {
  const { user, isLoading, error } = useUser();
  console.log(user);
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center">
        <WeatherLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-slate-600/50">
          <div className="text-red-400 text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Error Loading Profile
          </h2>
          <p className="text-slate-300 mb-6">{error.message}</p>
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center border border-slate-600/50">
          <div className="text-blue-400 text-4xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-white mb-4">Not Logged In</h2>
          <p className="text-slate-300 mb-6">
            Please log in to view your profile.
          </p>
          <a
            href="/auth/login"
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <div className="relative z-10 px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center text-slate-300 hover:text-white transition-colors mb-8"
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
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-600/50 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 px-8 py-6 border-b border-slate-600/50">
              <div className="flex items-center space-x-4">
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name || "Profile"}
                    className="w-20 h-20 rounded-full border-4 border-slate-600"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {user.name?.charAt(0) || user.email?.charAt(0) || "U"}
                  </div>
                )}
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    {user.name || "User"}
                  </h1>
                  <p className="text-slate-300">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="px-8 py-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Profile Information
                  </h3>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      Name
                    </label>
                    <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white">
                      {user.name || "Not provided"}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      Email
                    </label>
                    <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white">
                      {user.email || "Not provided"}
                    </div>
                  </div>

                  {user.nickname && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">
                        Nickname
                      </label>
                      <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white">
                        {user.nickname}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Account Details
                  </h3>

                  {user.sub && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">
                        User ID
                      </label>
                      <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white font-mono text-sm break-all">
                        {user.sub}
                      </div>
                    </div>
                  )}

                  {user.updated_at && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">
                        Last Updated
                      </label>
                      <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white">
                        {new Date(user.updated_at).toLocaleDateString()}
                      </div>
                    </div>
                  )}

                  {user.email_verified !== undefined && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">
                        Email Verified
                      </label>
                      <div className="bg-slate-700/50 rounded-lg px-4 py-3 text-white flex items-center">
                        {user.email_verified ? (
                          <>
                            <svg
                              className="w-5 h-5 text-green-400 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            Verified
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-5 h-5 text-red-400 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                            Not Verified
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-slate-600/50 flex flex-col sm:flex-row gap-4">
                <a
                  href="/auth/logout"
                  className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 text-center"
                >
                  Logout
                </a>
                <Link
                  href="/"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 text-center"
                >
                  Back to Weather
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
