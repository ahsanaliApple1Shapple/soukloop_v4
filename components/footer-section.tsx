import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function FooterSection() {
  return (
    <footer className="bg-white">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1920px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1248px] grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Description */}
          <div>
            <div className="mb-4">
              <Link href="/">
                <h2 className="text-2xl font-bold">
                  {/* <span className="text-[#E87A3F]">Souk</span>
                  <span className="text-[#008080]">Loop</span> */}
                  <img src="/images/logo.png" alt="SoukLoop" className="h-10" />
                </h2>
              </Link>
            </div>
            <p className="mb-1 text-sm leading-relaxed text-gray-600">
              Vivamus tristique odio sit amet velit semper, eu posuere turpis
              interdum.
            </p>
            <p className="mb-5 text-sm text-gray-600">Cras egestas purus</p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              <div className="group flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#E87A3F] transition-colors hover:bg-[#E87A3F]">
                <Facebook className="size-4 fill-current text-[#E87A3F] transition-colors group-hover:text-white" />
              </div>
              <div className="flex size-8 cursor-pointer items-center justify-center">
                <Twitter className="size-4 text-black transition-colors hover:text-gray-700" />
              </div>
              <div className="flex size-8 cursor-pointer items-center justify-center">
                <Instagram className="size-4 text-black transition-colors hover:text-gray-700" />
              </div>
              <div className="flex size-8 cursor-pointer items-center justify-center">
                <div className="relative size-4 rounded-full bg-black transition-colors hover:bg-gray-700">
                  <div
                    className="absolute inset-0 rounded-full bg-white"
                    style={{ clipPath: "circle(25% at 50% 30%)" }}
                  ></div>
                  <div className="absolute bottom-0.5 left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-white"></div>
                </div>
              </div>
              <div className="flex size-8 cursor-pointer items-center justify-center">
                <Youtube className="size-4 text-black transition-colors hover:text-gray-700" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-black">
              QUICK LINK
            </h3>
            <div className="flex flex-col">
              <Link href="/#">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors hover:text-[#E87A3F]">
                  Home
                </button>
              </Link>

              <Link href="/products">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors  hover:text-[#E87A3F]">
                  Products
                </button>
              </Link>

              <Link href="/about-us">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors  hover:text-[#E87A3F]">
                  About Us
                </button>
              </Link>

              <Link href="/FAQs">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors  hover:text-[#E87A3F]">
                  FAQs
                </button>
              </Link>

              <Link href="/contactus">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors  hover:text-[#E87A3F]">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-black">
              SUPPORT
            </h3>
            <div className="flex flex-col gap-2">
              <Link href="/FAQs">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors hover:text-[#E87A3F]">
                  Help &amp; Support
                </button>
              </Link>
              <Link href="/pricing">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors hover:text-[#E87A3F]">
                  Pricing
                </button>
              </Link>
              <Link href="/terms&conditions">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors hover:text-[#E87A3F]">
                  Terms &amp; Conditions
                </button>
              </Link>

              <Link href="/privacypolicy">
                <button className="w-full rounded-md px-4 py-2 text-left text-sm  text-gray-700 transition-colors hover:text-[#E87A3F]">
                  Privacy Policy
                </button>
              </Link>
            </div>
          </div>
          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-black">
              NEWSLETTER
            </h3>
            <div className="mb-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E87A3F] focus:outline-none focus:ring-1 focus:ring-[#E87A3F]"
              />
              <Button className="w-full rounded-md border border-[#E87A3F] bg-[#E87A3F] text-sm font-medium text-white hover:bg-[#d96d34] sm:w-auto">
                Subscribe
              </Button>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              Stay on trend — subscribe to our newsletter for exclusive
              discounts and style updates!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#E87A3F] py-3 pt-6">
        <div className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between text-center md:flex-row md:text-left">
            {/* Left */}
            <div className="mb-3 flex flex-col items-center space-y-2 text-xs text-white md:mb-0 md:flex-row md:space-x-6 md:space-y-0">
              <span>Copyright © 2023 3legant. All rights reserved</span>
              <div className="flex items-center space-x-6">
                <a href="/privacypolicy" className="hover:underline">
                  Privacy Policy
                </a>
                <a href="/terms&conditions" className="hover:underline">
                  Terms & Conditions
                </a>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end">
              <div className="flex h-[28px] min-w-[45px] items-center justify-center rounded bg-white px-3 py-1.5">
                <span className="text-[10px] font-bold text-blue-600">
                  VISA
                </span>
              </div>
              <div className="flex h-[28px] min-w-[55px] items-center justify-center rounded bg-white px-2 py-1.5">
                <span className="text-center text-[7px] font-bold leading-tight text-blue-600">
                  AMERICAN
                  <br />
                  EXPRESS
                </span>
              </div>
              <div className="flex h-[28px] min-w-[45px] items-center justify-center rounded bg-white px-2 py-1.5">
                <div className="flex items-center">
                  <div className="size-3 rounded-full bg-red-500"></div>
                  <div className="-ml-1.5 size-3 rounded-full bg-yellow-400"></div>
                </div>
              </div>
              <div className="flex h-[28px] min-w-[45px] items-center justify-center rounded bg-white px-3 py-1.5">
                <span className="text-[10px] font-bold text-purple-600">
                  stripe
                </span>
              </div>
              <div className="flex h-[28px] min-w-[45px] items-center justify-center rounded bg-white px-3 py-1.5">
                <span className="text-[10px] font-bold text-blue-600">
                  PayPal
                </span>
              </div>
              <div className="flex h-[28px] min-w-[45px] items-center justify-center rounded bg-white px-3 py-1.5">
                <div className="flex items-center space-x-0.5">
                  <div className="size-2.5 rounded-sm bg-black"></div>
                  <span className="text-[10px] font-medium text-black">
                    Pay
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
