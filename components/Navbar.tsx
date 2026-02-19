"use client";

import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/services", label: "Services" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <div className="max-w-7xl mx-auto bg-white rounded-full shadow-lg shadow-black/5 px-4 sm:px-8 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex items-center gap-0.5">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M4 6L12 6" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M4 11L16 11" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M4 16L12 16" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M4 21L16 21" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900">
            Align<span className="text-[#4F46E5]">Well</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#4F46E5] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-5">
          <a href="tel:+15551234567" className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <div className="w-8 h-8 rounded-full bg-[#4F46E5]/10 flex items-center justify-center">
              <FiPhone className="text-[#4F46E5]" size={14} />
            </div>
            (555) 123-4567
          </a>
          <Link
            href="/contact"
            className="gradient-primary text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Schedule an Appointment
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white rounded-2xl shadow-lg mt-2 mx-3 sm:mx-4 px-6 pb-6 pt-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-gray-700 font-medium border-b border-gray-50"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <a href="tel:+15551234567" className="flex items-center gap-2 text-gray-600">
              <FiPhone className="text-[#4F46E5]" />
              (555) 123-4567
            </a>
            <Link
              href="/contact"
              className="gradient-primary text-white text-center font-semibold px-6 py-3 rounded-full"
              onClick={() => setMobileOpen(false)}
            >
              Schedule an Appointment
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
