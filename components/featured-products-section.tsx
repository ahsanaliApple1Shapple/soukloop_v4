"use client"

import { useState, useEffect, useRef } from "react"
import ProductGridSection from "./product-grid-section"

const categories = ["Formalwear", "Sneakers", "Deals", "Necklaces", "Streetwear"]

export default function FeaturedProductsSection() {
  const [activeCategory, setActiveCategory] = useState("Deals")
  const scrollRef = useRef<HTMLDivElement | null>(null)

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const scrollStep = 1 // pixels per step
    const interval = setInterval(() => {
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
        scrollContainer.scrollLeft = 0 // reset when end reached
      } else {
        scrollContainer.scrollLeft += scrollStep
      }
    }, 30) // speed (lower = faster)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-[#f9f9f9]">
      <div className="py-0">
        <div className="container mx-auto px-4 leading-7 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl lg:text-5xl">
              <span className="font-extrabold text-[#e0622c]">Featured</span>{" "}
              <span className="font-light italic text-gray-900">Products</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Explore the Hottest Trending Products from Our Most Wanted Collections
            </p>
          </div>

          {/* Category Navigation with Auto Scroll */}
          <div
            ref={scrollRef}
            className="
              scrollbar-hide mb-12 
              flex flex-nowrap items-center 
              space-x-4 overflow-x-auto 
              px-2 
              py-0 sm:space-x-6 sm:px-4 md:px-[50px] lg:space-x-12 lg:px-[130px]
            "
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-3 text-base font-medium transition-all duration-200 sm:px-8 sm:py-4 lg:px-10 ${
                  activeCategory === category
                    ? "rounded-full bg-[#e0622c] text-white shadow-md"
                    : "text-gray-900 hover:text-[#e0622c]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <ProductGridSection />
    </div>
  )
}
