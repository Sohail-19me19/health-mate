"use client";

import { Session } from "next-auth";
import Link from "next/link";
import { useState } from "react";
import { BiLogIn, BiMenu, BiX } from "react-icons/bi";
import { HiHeart } from "react-icons/hi";
import ProfileDrawer from "./profile-drawer";

const Navbar = ({ user }: { user?: Session["user"] }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold transition-all duration-300 hover:scale-105 md:text-3xl"
        >
          <div className="flex items-center gap-2">
            <HiHeart className="text-3xl text-red-500 md:text-4xl" />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              HEALTH
            </span>
            <span className="text-gray-800">MATE</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {user ? (
            <>
              <Link
                href="/"
                className="text-gray-700 transition-colors hover:text-blue-600"
              >
                Dashboard
              </Link>
              <Link
                href="/add-report"
                className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                + Add Report
              </Link>
              <ProfileDrawer user={user} />
            </>
          ) : (
            <Link
              href="/sign-in"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <BiLogIn className="text-xl" />
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-2xl text-gray-700 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <BiX /> : <BiMenu />}
        </button>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 top-full w-full border-t border-gray-100 bg-white shadow-lg md:hidden">
            <div className="flex flex-col gap-4 px-4 py-6">
              {user ? (
                <>
                  <Link
                    href="/"
                    className="text-gray-700 transition-colors hover:text-blue-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/add-report"
                    className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-center font-semibold text-white transition-all duration-300"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    + Add Report
                  </Link>
                  <div onClick={() => setIsMobileMenuOpen(false)}>
                    <ProfileDrawer user={user} />
                  </div>
                </>
              ) : (
                <Link
                  href="/sign-in"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 font-semibold text-white transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <BiLogIn className="text-xl" />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
