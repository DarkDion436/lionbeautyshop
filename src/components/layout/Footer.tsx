"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa6";

const shopLinks = [
  {
    name: "Skin Care",
    href: "/category/skincare",
  },
  {
    name: "Hair Care",
    href: "/category/haircare",
  },
  {
    name: "Makeup",
    href: "/category/makeup",
  },
  {
    name: "Supplements",
    href: "/category/supplements",
  },
];

const supportLinks = [
  {
    name: "About Us",
    href: "/about",
  },
  {
    name: "Contact Us",
    href: "/contact",
  },
  {
    name: "FAQs",
    href: "/faq",
  },
  {
    name: "Shipping Policy",
    href: "/shipping-policy",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="container-custom py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="badge-primary">
                Beauty Updates
              </span>

              <h2 className="mt-5 text-4xl font-bold lg:text-5xl">
                Join Our Beauty Community
              </h2>

              <p className="mt-4 max-w-xl text-slate-400">
                Subscribe to receive exclusive beauty tips,
                skincare advice, new arrivals, and special
                discounts directly to your inbox.
              </p>
            </div>

            <form className="flex flex-col gap-4 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email address"
                className="input-custom flex-1 bg-white"
              />

              <button
                type="submit"
                className="btn-secondary whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/">
              <h2 className="font-serif text-3xl font-bold text-white">
                Lion of Judah
              </h2>

              <p className="mt-1 uppercase tracking-[0.3em] text-slate-500">
                Beauty Shop
              </p>
            </Link>

            <p className="mt-6 leading-8 text-slate-400">
              Premium beauty, skincare, wellness, and
              cosmetic products carefully selected to help
              you look beautiful and feel confident every day.
            </p>

            {/* Socials */}
            <div className="mt-8 flex gap-4">
              {[
                FaFacebookF,
                FaInstagram,
                FaTiktok,
                FaPinterestP,
                FaYoutube,
              ].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Shop Categories
            </h3>

            <ul className="space-y-4">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 transition hover:text-[var(--primary)]"
                  >
                    <ArrowRight
                      size={14}
                      className="transition group-hover:translate-x-1"
                    />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Customer Support
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 transition hover:text-[#C8A04D]"
                  >
                    <ArrowRight
                      size={14}
                      className="transition group-hover:translate-x-1"
                    />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xl font-semibold">
              Contact Us
            </h3>

            <div className="space-y-6">
              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-1 text-[var(--primary)]"
                />

                <div>
                  <p className="text-slate-400">
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="text-[var(--primary)]"
                />

                <a
                  href="tel:+254700000000"
                  className="text-slate-400 transition hover:text-[#C8A04D]"
                >
                  +254 700 000 000
                </a>
              </div>

              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="text-[var(--primary)]"
                />

                <a
                  href="mailto:support@lionofjudahbeauty.com"
                  className="text-slate-400 transition hover:text-[#C8A04D]"
                >
                  support@lionofjudahbeauty.com
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-semibold text-white">
                Secure Shopping
              </h4>

              <p className="mt-2 text-sm text-slate-400">
                Protected payments, trusted products, and
                reliable customer support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Lion of Judah Beauty
            Shop. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#C8A04D]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="hover:text-[#C8A04D]"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/refund-policy"
              className="hover:text-[#C8A04D]"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}