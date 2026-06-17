"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const navLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Shop",
    href: "/shop",
  },
  {
    label: "Categories",
    href: "#",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-lg backdrop-blur-xl"
            : "bg-white"
        }`}
      >
        <div className="container-custom">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/">
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-wide text-[var(--primary)]">
                  Lion of Judah
                </h1>

                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Beauty Shop
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative font-medium text-slate-700 transition hover:text-[var(--primary)]"
                >
                  <span className="flex items-center gap-1">
                    {link.label}

                    {link.label === "Categories" && (
                      <ChevronDown size={16} />
                    )}
                  </span>

                  <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[var(--primary)] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-3 lg:flex">
              <button className="rounded-full p-2 transition hover:bg-slate-100">
                <Search size={20} />
              </button>

              <button className="rounded-full p-2 transition hover:bg-slate-100">
                <Heart size={20} />
              </button>

              <button className="rounded-full p-2 transition hover:bg-slate-100">
                <User size={20} />
              </button>

              <button className="relative rounded-full p-2 transition hover:bg-slate-100">
                <ShoppingBag size={20} />

                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-semibold text-white">
                  0
                </span>
              </button>

              <Link
                href="/shop"
                className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
              >
                Shop Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden"
            >
              {mobileOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-300 lg:hidden ${
          mobileOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="container-custom pt-28">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-slate-200 pb-4 text-lg font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 flex gap-4">
            <button className="rounded-full border p-3">
              <Search size={20} />
            </button>

            <button className="rounded-full border p-3">
              <Heart size={20} />
            </button>

            <button className="rounded-full border p-3">
              <User size={20} />
            </button>

            <button className="rounded-full border p-3">
              <ShoppingBag size={20} />
            </button>
          </div>

          <Link
            href="/shop"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-6 py-4 font-semibold text-white"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </>
  );
}