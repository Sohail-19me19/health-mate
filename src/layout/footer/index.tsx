"use client";

import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaHeart,
} from "react-icons/fa";
import { HiHeart } from "react-icons/hi";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link
              href="/"
              className="mb-4 flex items-center gap-2 text-2xl font-extrabold"
            >
              <HiHeart className="text-3xl text-red-500" />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                HEALTH
              </span>
              <span>MATE</span>
            </Link>
            <p className="mb-4 max-w-md text-gray-400">
              Your intelligent health companion powered by AI. Track your health
              reports, get AI-powered insights, and take control of your
              wellness journey.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full bg-gray-700 p-3 text-xl transition-all duration-300 hover:bg-blue-600 hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-700 p-3 text-xl transition-all duration-300 hover:bg-blue-400 hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-700 p-3 text-xl transition-all duration-300 hover:bg-pink-600 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-700 p-3 text-xl transition-all duration-300 hover:bg-blue-700 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-700 p-3 text-xl transition-all duration-300 hover:bg-gray-800 hover:scale-110"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/add-report"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Add Report
                </Link>
              </li>
              <li>
                <Link
                  href="/profile-settings"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Profile Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Support</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-gray-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="flex items-center gap-2 text-sm text-gray-400">
              © {currentYear} HealthMate. Made with{" "}
              <FaHeart className="text-red-500" /> for better health
            </p>
            <p className="text-sm text-gray-400">
              Powered by{" "}
              <span className="font-semibold text-blue-400">Gemini AI</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
