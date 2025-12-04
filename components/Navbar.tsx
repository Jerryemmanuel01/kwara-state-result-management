"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import kwaraLogo from "@/assets/Kwara-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src={kwaraLogo}
              alt="Kwara State Logo"
              className="h-14 w-[100px] object-contain"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#about"
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              About
            </Link>
            <Link
              href="#features"
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              Features
            </Link>
            <Link
              href="#why-pbresult"
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              Why PBResult
            </Link>
            <div className="pl-8 space-x-8">
              <a
                href="https://schoolhub.pbresultvault.com/"
                target="_blank"
                className="px-4 py-2 whitespace-nowrap bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 font-medium"
              >
                School Login
              </a>
              <a
                href="https://teacherhub.pbresultvault.com/login"
                target="_blank"
                className="px-4 py-2 whitespace-nowrap bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-300 font-medium"
              >
                Teacher Login
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 hover:text-green-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              About
            </Link>
            <Link
              href="#features"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              Features
            </Link>
            <Link
              href="#why-pbresult"
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
            >
              Why PBResult
            </Link>
            <a
              href="https://schoolhub.pbresultvault.com/"
              target="_blank"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 font-medium text-center"
            >
              School Login
            </a>
            <a
              href="https://teacherhub.pbresultvault.com/login"
              target="_blank"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-300 font-medium text-center"
            >
              Teacher Login
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
