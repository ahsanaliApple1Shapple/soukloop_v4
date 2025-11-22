"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Formalwear", image: "/categories/formalwear.png" },
  { name: "Handbags", image: "/categories/handbags.png" },
  { name: "Sneakers", image: "/categories/sneakers.png" },
  { name: "Necklaces", image: "/categories/necklaces.png" },
  { name: "Knitwear", image: "/categories/knitwear.png" },
  { name: "Earrings", image: "/categories/earrings.png" },
];

export default function CategoriesSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollStep = 1; // speed of scrolling
    const delay = 20; // smoothness (ms)

    const autoScroll = setInterval(() => {
      if (
        container.scrollLeft >=
        container.scrollWidth - container.clientWidth
      ) {
        container.scrollLeft = 0; // reset to start
      } else {
        container.scrollLeft += scrollStep;
      }
    }, delay);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <div className="bg-[#fdf7f4] py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-row items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Categories
          </h2>
          <div className="flex cursor-pointer items-center text-gray-700 transition-colors hover:text-[#E87A3F]">
            <span className="mr-2 text-base font-medium sm:text-lg">
              View More
            </span>
            <ArrowRight className="size-5" />
          </div>
        </div>

        {/* Mobile Auto-Scrolling */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex space-x-4 overflow-x-auto scroll-smooth sm:hidden"
          style={{ msOverflowStyle: "none", scrollbarWidth: "none" }} // hide scrollbar (Firefox + IE)
        >
          {categories.map((category, index) => (
            <div
              key={index}
              className="group flex w-40 shrink-0 cursor-pointer flex-col items-center rounded-2xl bg-white"
            >
              <div className="mb-3 aspect-square w-full overflow-hidden rounded-2xl border-[6px] border-solid border-white bg-white shadow-sm transition-shadow hover:shadow-md">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  width={200}
                  height={200}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="text-center text-sm font-medium text-gray-900">
                {category.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Grid for larger screens */}
        <div className="hidden grid-cols-2 gap-4 sm:grid sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group flex cursor-pointer flex-col items-center rounded-2xl bg-white hover:bg-[#e0622c]"
            >
              <div className="mb-3 aspect-square w-full overflow-hidden rounded-2xl border-[6px] border-solid border-white bg-white shadow-sm transition-shadow hover:shadow-md sm:border-[10px] group-hover:bg-[#e0622c] group-hover:border-[#e0622c]">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  width={200}
                  height={200}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="text-center text-sm font-medium text-gray-900 sm:text-base md:text-lg group-hover:text-white">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Hide scrollbar (Chrome, Safari, Edge) */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
