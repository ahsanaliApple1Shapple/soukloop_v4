"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "Client Name",
    location: "Location",
    rating: 5,
    text: "Absolutely love this Dress! The leather feels premium, and the design is so sleek. It goes with everything and fits all my essentials—stylish and practical!",
    profileImage: "/woman-profile-1.png",
    productImage: "/testimonials/pink-pleated-dress.png",
  },
  {
    id: 2,
    name: "Client Name",
    location: "Location",
    rating: 5,
    text: "Absolutely love this Dress! The leather feels premium, and the design is so sleek. It goes with everything and fits all my essentials—stylish and practical!",
    profileImage: "/woman-profile-2.png",
    productImage: "/testimonials/handbag-beige.png",
  },
  {
    id: 3,
    name: "Client Name",
    location: "Location",
    rating: 5,
    text: "Absolutely love this bag! The leather feels premium, and the design is so sleek. It goes with everything and fits all my essentials—stylish and practical!",
    profileImage: "/woman-profile-3.png",
    productImage: "/testimonials/pink-coat.png",
  },
  {
    id: 4,
    name: "Client Name",
    location: "Location",
    rating: 5,
    text: "Absolutely love this product! The quality feels premium, and the design is so sleek. It goes with everything and fits all my essentials—stylish and practical!",
    profileImage: "/woman-profile-4.png",
    productImage: "/testimonials/white-dress.png",
  },
  {
    id: 5,
    name: "Client Name",
    location: "Location",
    rating: 5,
    text: "Absolutely love this item! The quality feels premium, and the design is so sleek. It goes with everything and fits all my essentials—stylish and practical!",
    profileImage: "/woman-profile-1.png",
    productImage: "/testimonials/pink-pleated-dress.png",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const extendedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];

  // Responsive widths
  const baseCardWidth = 280; // mobile base
  const gap = 24;
  const slideWidth = baseCardWidth + gap;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => prev - 1);
  }, []);

  useEffect(() => {
    if (currentIndex >= testimonials.length * 2) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(testimonials.length);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 500);
    } else if (currentIndex <= 0) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(testimonials.length);
        setTimeout(() => setIsTransitioning(true), 50);
      }, 500);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  useEffect(() => {
    setCurrentIndex(testimonials.length);
  }, []);

  return (
    <div className="bg-[#f9f9f9] py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl">
            <span className="font-light italic text-gray-900">Clients</span>{" "}
            <span className="font-bold text-[#e0622c]">Testimonials</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
            Our clients&apos; success is our pride, hear what they have to say.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative mb-12 overflow-hidden">
          <div className="flex justify-center">
            <div
              className={`flex gap-6 ${
                isTransitioning
                  ? "transition-transform duration-500 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${currentIndex * slideWidth}px)`,
                width: `${extendedTestimonials.length * slideWidth}px`,
              }}
            >
              {extendedTestimonials.map((testimonial, index) => (
                <div
                  key={`${testimonial.id}-${index}`}
                  className="w-[85vw] shrink-0 sm:w-[320px] md:w-[340px] lg:w-[365px]"
                >
                  <div className="h-auto min-h-[360px] rounded-2xl bg-white p-6 shadow-sm sm:min-h-[380px]">
                    {/* Profile */}
                    <div className="mb-4 flex items-start">
                      <div className="mr-3 size-12 shrink-0 overflow-hidden rounded-full">
                        <Image
                          src={testimonial.profileImage || "/placeholder.svg"}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="size-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-gray-900">
                          {testimonial.name}
                        </h3>
                        <p className="mb-1 text-xs text-gray-500">
                          {testimonial.location}
                        </p>
                        <div className="flex items-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="size-3 fill-current text-[#e0622c]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Testimonial Text */}
                    <p className="mb-4 text-sm leading-relaxed text-gray-700">
                      {testimonial.text}
                    </p>

                    {/* Product Image */}
                    <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-50">
                      <Image
                        src={testimonial.productImage || "/placeholder.svg"}
                        alt="Product"
                        width={288}
                        height={216}
                        className="size-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center space-x-4">
          <Button
            onClick={prevSlide}
            size="icon"
            className="size-10 rounded-full border-0 bg-[#F4C2A7] text-white shadow-none hover:bg-[#F0B89A] sm:size-12"
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            onClick={nextSlide}
            size="icon"
            className="size-10 rounded-full border-0 bg-[#E87A3F] text-white shadow-none hover:bg-[#d96d34] sm:size-12"
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
