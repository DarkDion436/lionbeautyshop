"use client";

import Link from "next/link";
import {
  Truck,
  Gift,
  Mail,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

export default function AnnouncementBar() {
  return (
    <div className="hidden border-b border-white/10 bg-black text-white lg:block">
      <div className="container-custom">
        <div className="flex h-10 items-center justify-between text-xs">
          {/* Left Side: Social Media & Contact */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Link href="#" className="transition hover:text-blue-400">
                <FaFacebookF size={13} />
              </Link>
              <Link href="#" className="transition hover:text-blue-400">
                <FaInstagram size={13} />
              </Link>
              <Link href="#" className="transition hover:text-blue-400">
                <FaTiktok size={13} />
              </Link>
            </div>

            <div className="h-4 w-[1px] bg-white/20" />

            <div className="flex items-center gap-4">
              <a 
                href="mailto:support@lionofjudahbeauty.com" 
                className="flex items-center gap-2 transition hover:text-blue-400"
              >
                <Mail size={13} />
                <span>support@lionofjudahbeauty.com</span>
              </a>
              <a 
                href="tel:+254700000000" 
                className="flex items-center gap-2 transition hover:text-blue-400"
              >
                <Phone size={13} />
                <span>+254 700 000 000</span>
              </a>
            </div>
          </div>

          {/* Right Side: Promos */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Truck size={14} className="text-blue-400" />
              <span>Free Delivery on Orders Above KSh 5,000</span>
            </div>

            <div className="flex items-center gap-2">
              <Gift size={14} className="text-blue-400" />
              <span>Get 10% Off Your First Order</span>
            </div>

            <Link
              href="/shop"
              className="font-semibold text-blue-400 transition hover:text-white"
            >
              Shop Now →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}