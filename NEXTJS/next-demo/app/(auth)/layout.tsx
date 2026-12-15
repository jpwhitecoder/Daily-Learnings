"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const authLinks = [
  { href: "/", label: "Home" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
  { href: "/forgot-password", label: "Forgot Password" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  console.log(pathname)
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex-shrink-0">
                <a href="#" className="text-xl font-bold tracking-wider hover:text-blue-400 transition">
                  BRAND
                </a>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-6">
                  {authLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={
                          isActive
                            ? "text-white bg-slate-800 px-3 py-2 rounded-md text-sm font-medium"
                            : "text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition"
                        }
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex-1">{children}</div>

        <footer className="bg-slate-900 text-gray-300 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <h2 className="text-white text-lg font-bold tracking-wider">BRAND</h2>
                <p className="text-sm text-gray-400">
                  Building clean, beautiful, and responsive web layouts using modern CSS utility classes.
                </p>
              </div>
              <div>
                <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Solutions</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">Marketing</a></li>
                  <li><a href="#" className="hover:text-white transition">Analytics</a></li>
                  <li><a href="#" className="hover:text-white transition">Commerce</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Support</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                  <li><a href="#" className="hover:text-white transition">Guides</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Company</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition">Careers</a></li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400 text-center md:text-left">
                &copy; 2026 Brand Inc. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-white transition text-sm">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition text-sm">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
