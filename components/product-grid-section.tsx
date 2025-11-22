"use client";
import { useEffect, useRef, useState } from "react";
import { useCart } from "../app/context/CartContext";
import Image from "next/image";
import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const products = [
  {
    id: 1,
    image: "/products/handbag-beige.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 2,
    image: "/products/handbag-butterfly.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 3,
    image: "/products/handbag-cherry.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 4,
    image: "/products/handbag-tan-structured.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 5,
    image: "/products/handbag-white-luxury.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
  {
    id: 6,
    image: "/products/handbag-white-crossbody.png",
    title: "Premium Leather Bag",
    description: "A timeless striped design meets tailored elegance...",
    price: "$199.99",
    originalPrice: "$299.99",
    daysAgo: "4 days ago",
  },
];

export default function ProductGridSection() {
  const { addToCart } = useCart();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [animatingId, setAnimatingId] = useState<number | null>(null);
  const [toast, setToast] = useState(false);

  // Auto-scroll for mobile
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollInterval = setInterval(() => {
      if (window.innerWidth < 640) {
        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth
        ) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: 200, behavior: "smooth" });
        }
      }
    }, 2500);
    return () => clearInterval(scrollInterval);
  }, []);

  const handleAddToCart = (product: any) => {
    setAnimatingId(product.id);

    // Simulate animation duration
    setTimeout(() => {
      addToCart({
        id: product.id,
        title: product.title,
        description: product.description,
        image: product.image,
        price: parseFloat(product.price.replace("$", "")),
        originalPrice: parseFloat(product.originalPrice.replace("$", "")),
      });
      setAnimatingId(null);
      setToast(true);
      setTimeout(() => setToast(false), 2500);
    }, 1200);
  };

  return (
    <div className="relative bg-[#f9f9f9] py-2.5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-row items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Handbags
          </h2>
          <div className="flex cursor-pointer items-center text-gray-700 transition-colors hover:text-[#e0622c]">
            <span className="mr-2 text-base font-medium sm:text-lg">
              View More
            </span>
            <ArrowRight className="size-5" />
          </div>
        </div>

        {/* Products */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-6 overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[80%] rounded-2xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:min-w-0 sm:p-6"
            >
              {/* Product Image */}
              <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-50">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Info */}
              <div>
                <div className="mb-2 flex items-start justify-between">
                  <span className="text-xs text-gray-500 sm:text-sm">
                    {product.daysAgo}
                  </span>
                  <Heart className="size-5 cursor-pointer fill-current text-[#e0622c] sm:size-6" />
                </div>

                <div className="mb-3 flex items-center gap-2">
                  <span className="text-lg font-black text-gray-900 sm:text-2xl">
                    {product.price}
                  </span>
                  <span className="text-sm text-gray-400 line-through sm:text-lg">
                    {product.originalPrice}
                  </span>
                </div>

                <h3 className="mb-2 text-base font-semibold text-gray-900 sm:text-xl">
                  {product.title}
                </h3>
                <p className="mb-6 text-sm text-gray-600 sm:text-base">
                  {product.description}
                </p>

                {/* Add to Cart Button */}
                <div className="relative">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    disabled={animatingId === product.id}
                    className="relative overflow-hidden flex w-full items-center justify-center gap-2 rounded-lg bg-[#e0622c] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c55424]"
                  >
                    {animatingId === product.id ? "Adding..." : "Add to cart"}
                    <ShoppingCart className="size-5" />
                    {animatingId === product.id && (
                      <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                        className="absolute inset-0 bg-white/50"
                      />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 100, y: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-6 right-6 z-50 rounded-lg bg-[#101010] text-white px-5 py-3 shadow-lg"
          >
            ✅ Product added successfully
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
