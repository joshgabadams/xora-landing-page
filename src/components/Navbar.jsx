// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import Button from "./Button";
import Logo from "../assets/Logo.svg";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Modules", href: "#modules" },
    { name: "Pricing", href: "#pricing" },
    { name: "Resources", href: "#resources" },
    { name: "Blog", href: "#blog" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* LEFT: Logo */}
          <div className="flex items-center gap-3">
            <img src={Logo} alt="XORA Logo" className="w-10 h-10 object-contain" />
            <span className="text-2xl font-bold text-[#1A1A1A] tracking-tight">
              XORA
            </span>
          </div>

          {/* MIDDLE: Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-[#0B5FFF] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* RIGHT: Actions */}
          <div className="hidden lg:flex items-center gap-5">

            {/* Search */}
            <button
              className="text-gray-500 hover:text-[#0B5FFF] transition-colors p-2"
              aria-label="Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Notifications */}
            <button
              className="relative text-gray-500 hover:text-[#0B5FFF] transition-colors p-2"
              aria-label="Notifications"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.003 6.003 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-[9px] text-white rounded-full flex items-center justify-center font-bold">
                3
              </span>
            </button>

            {/* Avatar */}
            <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer border border-gray-200 hover:border-[#0B5FFF] transition-colors">
              <span className="text-xs font-semibold text-gray-700">JD</span>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <Button variant="secondary" size="small">Login</Button>
              <Button variant="primary" size="small">Get Started Free</Button>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden text-gray-700 hover:text-[#0B5FFF] transition-colors p-2"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-6 py-8 flex flex-col gap-6 text-base font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-[#0B5FFF] transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}

            <div className="flex flex-col gap-3 pt-6 border-t border-gray-100">
              <Button variant="secondary" size="medium" className="w-full">Login</Button>
              <Button variant="primary" size="medium" className="w-full">Get Started Free</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}