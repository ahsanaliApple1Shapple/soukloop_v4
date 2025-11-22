"use client";

import { useEffect, useRef } from "react";
import EcommerceHeader from "@/components/ecommerce-header";
import TestimonialsSection from "@/components/testimonials-section";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SoukLoopAbout() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // ✅ Auto-scroll logic for team carousel
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollSpeed = 0.5; // adjust speed here
    let scrollInterval: NodeJS.Timeout;

    const startScroll = () => {
      scrollInterval = setInterval(() => {
        if (!scrollContainer) return;
        scrollAmount += scrollSpeed;
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
      }, 16); // 60fps
    };

    startScroll();

    scrollContainer.addEventListener("mouseenter", () =>
      clearInterval(scrollInterval)
    );
    scrollContainer.addEventListener("mouseleave", startScroll);

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <EcommerceHeader />

      {/* Hero Section */}
      <section
        className="relative min-h-[250px] w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-section.png')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex min-h-[400px] items-center justify-center px-4 text-center text-white">
          <div className="max-w-4xl">
            <h1 className="mb-4 text-2xl font-bold sm:mb-6 sm:text-4xl md:text-6xl">
              Wear the story. Live the loop
            </h1>
            <p className="mx-auto max-w-3xl text-sm leading-relaxed sm:text-base md:text-xl">
              Soukloop brings together style, comfort, and meaning—made for how
              you really live. We give pre-loved fashion a fresh start, so you
              can express yourself, shop sustainably, and find pieces that tell
              a story—just like you do.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 sm:text-4xl md:text-5xl">
                About <span className="text-[#e0622c]">SoukLoop</span>
              </h2>

              <div className="space-y-4 text-sm leading-relaxed text-gray-700 sm:text-base">
                <p>
                  We started Soukloop with a simple belief: great clothes
                  shouldn't end up forgotten in the back of a closet—or worse,
                  in a landfill.
                </p>
                <p>
                  Soukloop is where pre-loved fashion gets a fresh start. It's a
                  space to pass on what you've loved and discover clothes that
                  feel just right—without the high price tag or the waste.
                </p>
                <p>
                  Our mission is to make second nature. Every item on Soukloop
                  has a story, and we love that you're helping write the next
                  chapter.
                </p>
                <p>
                  We're more than just a marketplace—we're a growing community
                  that cares about style, sustainability, and making smart
                  choices that still feel like you.
                </p>
                <p>Because fashion doesn't have to be fast to be exciting.</p>
                <p>And looking good shouldn't come at the planet's expense.</p>
              </div>

              <div className="flex flex-row gap-4 pt-4 sm:flex-row">
                <Link href="/contactus">
                  <Button className="h-12 w-full rounded-full bg-[#e0622c] font-medium text-white hover:bg-[#c55424] sm:h-14 sm:w-[200px]">
                    Contact Us
                  </Button>
                </Link>
                <Link href="/products">
                  <Button
                    variant="outline"
                    className="h-12 w-full rounded-full border-[#e0622c] bg-transparent font-medium text-[#e0622c] hover:bg-[#e0622c] hover:text-white sm:h-14 sm:w-[200px]"
                  >
                    View Products
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative w-full">
              <div
                className="h-[350px] w-full overflow-hidden rounded-lg bg-cover bg-center sm:h-[360px] md:h-[500px] lg:h-[622px]"
                style={{
                  backgroundImage: "url('/images/about-team-photo.png')",
                }}
              >
                <div className="size-full bg-gradient-to-br from-transparent to-black/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team - Auto Scrolling */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center md:text-left">
            <h2 className="mb-6 text-3xl font-bold text-black sm:text-5xl">
              Meet <span className="text-[#e0622c]">Our team</span>
            </h2>
            <p className="mx-auto max-w-4xl text-base text-gray-700 sm:text-lg md:mx-0">
              Meet the Soukloop team — a small crew with big hearts, passionate
              about fashion, sustainability, and making secondhand the first
              choice.
            </p>
          </div>

          {/* Auto-scroll row */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-hidden scroll-smooth md:flex-nowrap"
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-[320px] shrink-0 text-center md:w-[400px] md:text-left"
              >
                <div className="mx-auto mb-6 size-24 overflow-hidden rounded-full bg-gray-200 sm:mb-8 sm:size-28 md:mx-0">
                  <img
                    src={
                      i % 2 === 0
                        ? "/professional-man-headshot.png"
                        : "/professional-woman-headshot.png"
                    }
                    alt="Team member"
                    className="size-full object-cover"
                  />
                </div>
                <h3 className="mb-2 text-lg font-bold text-black sm:text-xl">
                  Full name {i}
                </h3>
                <p className="mb-4 text-sm text-gray-600 sm:mb-6 sm:text-base">
                  Job title
                </p>
                <p className="mb-6 text-sm leading-relaxed text-gray-700 sm:mb-8 sm:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse varius enim in eros elementum tristique.
                </p>
                <div className="flex justify-center gap-4 md:justify-start">
                  {/* LinkedIn */}
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="text-gray-600 hover:text-[#0A66C2]"
                  >
                    <svg viewBox="0 0 24 24" className="size-6 fill-current">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                    </svg>
                  </a>
                  {/* Twitter */}
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="text-gray-600 hover:text-black"
                  >
                    <svg viewBox="0 0 24 24" className="size-6 fill-current">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.8l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="text-gray-600 hover:text-pink-500"
                  >
                    <svg viewBox="0 0 24 24" className="size-6 fill-current">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.5-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FooterSection />
    </div>
  );
}
