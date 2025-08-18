"use client";

import Image from "next/image";
import { useUser } from "@auth0/nextjs-auth0";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

export default function Header() {
  const { user, isLoading } = useUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    right: 0,
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle click outside and escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        dropdownButtonRef.current &&
        !dropdownButtonRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest(".mobile-menu-trigger")
      ) {
        setIsMobileMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    }

    function handleScroll() {
      // Close dropdown on scroll to prevent positioning issues
      if (isDropdownOpen) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isDropdownOpen]);

  const updateDropdownPosition = () => {
    if (dropdownButtonRef.current) {
      const rect = dropdownButtonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 4, // Remove window.scrollY since we're using fixed positioning
        right: window.innerWidth - rect.right,
      });
    }
  };

  const handleDropdownToggle = () => {
    if (!isDropdownOpen) {
      updateDropdownPosition();
    }
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Update dropdown position on window resize
  useEffect(() => {
    if (isDropdownOpen) {
      const handleResize = () => {
        updateDropdownPosition();
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [isDropdownOpen]);

  if (isLoading) {
    return (
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-600/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-xl font-light text-white">
              Weather App
            </Link>
            <div className="w-8 h-8 bg-slate-700 rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-600/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/"
              className="text-xl font-light text-white hover:text-blue-300 transition-colors"
            >
              Weather App
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center">
              {user ? (
                <div className="relative">
                  <button
                    ref={dropdownButtonRef}
                    onClick={handleDropdownToggle}
                    className={`flex items-center space-x-2 text-slate-300 hover:text-white transition-all duration-200 focus:outline-non px-3 py-2 ${
                      isDropdownOpen ? "scale-95 " : "scale-100"
                    }`}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    aria-label="User menu"
                  >
                    {user.picture ? (
                      <Image
                        src={user.picture}
                        alt={user.name || "Profile"}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full border-2 border-slate-600"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {user.name?.charAt(0)}
                      </div>
                    )}
                    <span className="hidden sm:block text-sm font-medium">
                      {user.nickname}
                    </span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <a
                  href="/auth/login"
                  className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2  font-medium transition-colors focus:outline-none"
                >
                  Sign in
                </a>
              )}
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden">
              {user ? (
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="mobile-menu-trigger text-slate-300 hover:text-white transition-colors focus:outline-none  p-2"
                  aria-label="Open menu"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              ) : (
                <a
                  href="/auth/login"
                  className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-2 text-sm font-medium transition-colors  focus:outline-none"
                >
                  Sign in
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Dropdown Portal */}
      {mounted &&
        user &&
        isDropdownOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            className="fixed w-48 bg-slate-800 border border-slate-600 shadow-xl z-50 hidden md:block animate-in fade-in-0 zoom-in-95 duration-200"
            style={{
              top: `${dropdownPosition.top}px`,
              right: `${dropdownPosition.right}px`,
            }}
            role="menu"
            aria-orientation="vertical"
            aria-labelledby="user-menu-button"
          >
            <div className="py-1">
              <div className="px-4 py-2 text-xs text-slate-400 border-b border-slate-600">
                Signed in as
              </div>
              <div className="px-4 py-2 text-sm text-white font-medium border-b border-slate-600 truncate">
                {user.name}
              </div>
              <Link
                href="/profile"
                className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 transition-colors focus:outline-none focus:bg-slate-700 focus:text-white"
                onClick={() => setIsDropdownOpen(false)}
                role="menuitem"
                tabIndex={0}
              >
                Profile
              </Link>
              <a
                href="/auth/logout"
                className="block px-4 py-2 text-sm text-red-400 hover:text-red-200 hover:bg-red-900/50 transition-colors focus:outline-none focus:bg-red-900/50 focus:text-red-200 "
                role="menuitem"
                tabIndex={0}
              >
                Sign out
              </a>
            </div>
          </div>,
          document.body,
        )}

      {/* Mobile Menu Portal - Only show if user is logged in */}
      {mounted &&
        user &&
        isMobileMenuOpen &&
        createPortal(
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden animate-in fade-in-0 duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide Menu */}
            <div
              ref={mobileMenuRef}
              className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-slate-800 border-l border-slate-600 shadow-xl z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
                isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
              }`}
              role="dialog"
              aria-modal="true"
              aria-label="User menu"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-600">
                  <h2 className="text-lg font-medium text-white">Menu</h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-slate-300 hover:text-white transition-colors p-2  focus:outline-none "
                    aria-label="Close menu"
                  >
                    <svg
                      className="w-6 h-6"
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
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                  {user ? (
                    <div className="p-4">
                      {/* User Info */}
                      <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-600">
                        {user.picture ? (
                          <Image
                            src={user.picture}
                            alt={user.name || "Profile"}
                            width={48}
                            height={48}
                            className="w-12 h-12 rounded-full border-2 border-slate-600"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-slate-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                            {user.name?.charAt(0)}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-slate-400">
                            Signed in as
                          </div>
                          <div className="text-white font-medium truncate">
                            {user.name}
                          </div>
                          <div className="text-sm text-slate-300 truncate">
                            {user.nickname}
                          </div>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <nav className="space-y-2">
                        <Link
                          href="/profile"
                          className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors focus:outline-none focus:bg-slate-700 focus:text-white"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          Profile
                        </Link>
                        <a
                          href="/auth/logout"
                          className="block px-4 py-3 text-red-400 hover:text-red-200 hover:bg-red-900/50 transition-colors focus:outline-none focus:bg-red-900/50 focus:text-red-200"
                        >
                          Sign out
                        </a>
                      </nav>
                    </div>
                  ) : (
                    <div className="p-4">
                      <a
                        href="/auth/login"
                        className="block w-full text-center bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 font-medium transition-colors"
                      >
                        Sign in
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
