"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background Decoration */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[var(--primary)]/5 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[var(--primary)]/5 blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid min-h-[90vh] items-center gap-16 py-20 lg:grid-cols-2">
          {/* Content */}
          <div>
            <span className="badge-primary">
              ✨ Premium Beauty Collection
            </span>

            <h1 className="mt-6 font-serif text-5xl font-bold leading-tight text-black lg:text-7xl">
              Reveal Your
              <span className="block text-gradient">
                Natural Beauty
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Discover luxury skincare, cosmetics, wellness
              supplements, fragrances, and beauty essentials
              carefully selected to help you look and feel your
              absolute best.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="btn-primary gap-2"
              >
                Shop Collection
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="btn-outline"
              >
                Learn More
              </Link>
            </div>

            {/* Statistics */}
            <div className="mt-16 grid max-w-xl grid-cols-3 gap-8 border-t border-slate-200 pt-8">
              <div>
                <h3 className="text-3xl font-bold text-[var(--primary)]">
                  500+
                </h3>

                <p className="text-sm text-slate-600">
                  Beauty Products
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[var(--primary)]">
                  5K+
                </h3>

                <p className="text-sm text-slate-600">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[var(--primary)]">
                  4.9
                </h3>

                <p className="flex items-center gap-1 text-sm text-slate-600">
                  <Star
                    size={14}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  Customer Rating
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative mx-auto h-[650px] w-full max-w-[550px] overflow-hidden rounded-[40px] shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
              <Image
                src="/images/hero/beauty-hero.jpg"
                alt="Lion of Judah Beauty Shop"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Floating Card 1 */}
            <div className="absolute -left-6 top-20 hidden rounded-3xl bg-white p-5 shadow-xl lg:block">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                  <Image
                    src="/images/products/serum.jpg"
                    alt="Serum"
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Rose Glow Serum
                  </h4>

                  <p className="text-sm text-slate-500">
                    Best Seller
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -right-6 bottom-20 hidden rounded-3xl bg-white p-5 shadow-xl lg:block">
              <div>
                <p className="text-sm text-slate-500">
                  Trusted By
                </p>

                <h3 className="text-3xl font-bold text-[var(--primary)]">
                  5,000+
                </h3>

                <p className="text-sm text-slate-500">
                  Beauty Lovers
                </p>
              </div>
            </div>

            {/* Discount Badge */}
            <div className="absolute left-1/2 top-8 -translate-x-1/2 rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white shadow-xl">
              Up To 30% OFF
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}