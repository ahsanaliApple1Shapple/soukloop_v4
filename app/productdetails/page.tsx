"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Star,
  Heart,
  ShoppingCart,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Menu,
  Check,
  ChevronDown,
  Info,
  User,
  X,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useProduct } from "@/src/hooks/useProducts";
import { useReviews, useReviewAnalytics } from "@/src/hooks/useReviews";
import { useAuth } from "@/src/hooks/useAuth";
import Link from "next/link";

export default function ProductPage() {
  const searchParams = useSearchParams();
  const productId = searchParams?.get("id") || "";

  const [selectedSize, setSelectedSize] = useState("Small");
  const [quantity, setQuantity] = useState(5);
  const [activeTab, setActiveTab] = useState("Description");
  const [currentImageIndex, setCurrentImageIndex] = useState(-1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fetch product data from backend
  const { data: product, isLoading, error } = useProduct(productId);

  // Fetch reviews
  const {
    reviews,
    isLoading: isLoadingReviews,
    averageRating,
    totalReviews,
    createReview,
  } = useReviews(productId);

  const { getRatingBreakdown } = useReviewAnalytics(productId);
  const { user } = useAuth();

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const sizes = ["Small", "Medium", "Large", "Extra Large", "XXL"];
  const productImages = [
    "/images/product-thumb-1.png",
    "/images/product-thumb-2.png",
    "/images/product-thumb-3.png",
    "/images/product-thumb-4.png",
  ];

  const productFeatures = [
    "Comfortable",
    "Silk-soft",
    "Stretchable",
    "Washable",
    "Skinfriendly",
    "Antibacterial",
    "Quickly",
    "Seamless",
    "Moisturewicking",
    "Comfylike",
    "Shrinkproof",
    "Softtouch",
    "Featherlight",
    "Abrasion",
    "Stretchable",
  ];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollAmount = 0;
    const scrollStep = 1; // pixels per frame
    const interval = setInterval(() => {
      if (container) {
        container.scrollLeft += scrollStep;
        scrollAmount += scrollStep;

        // if reached the end, reset
        if (
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth
        ) {
          container.scrollLeft = 0;
          scrollAmount = 0;
        }
      }
    }, 20); // speed: smaller = faster

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full bg-white text-gray-800">
        {/* Top Bar */}
        <div className="h-11 bg-[#E87A3F] text-sm text-white">
          <div className="container mx-auto flex h-10 flex-wrap items-center justify-center px-4 sm:px-6 md:justify-between lg:justify-between lg:px-8">
            <div className="flex items-center space-x-2 text-xs sm:text-sm">
              <Check className="size-4" />
              <span className="hidden sm:inline">
                Free Shipping On All Orders Over $50
              </span>
              <span className="sm:hidden">
                Free Shipping On All Orders Over $50
              </span>
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-4 text-sm md:mt-0 md:justify-end">
              <div className="flex cursor-pointer items-center space-x-1 hover:opacity-80">
                <span>Eng</span>
                <ChevronDown className="size-4" />
              </div>
              <div className="flex cursor-pointer items-center space-x-1 hover:opacity-80">
                <span>USD</span>
                <ChevronDown className="size-4" />
              </div>
              <a href="#" className="hover:opacity-80">
                Privacy Policy
              </a>
              <a
                href="#"
                className="flex items-center space-x-1 hover:opacity-80"
              >
                <Info className="size-4" />
                <span>Need Help</span>
              </a>
            </div>
          </div>
        </div>
        {/* Main Header */}
        <div className="border-b border-gray-200 bg-white">
          <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-8">
            {/* Logo */}
            <div className="text-2xl font-bold sm:text-3xl">
              <span className="text-[#E87A3F]">Souk</span>
              <span className="text-[#008080]">Loop</span>
            </div>

            {/* Desktop Icons */}
            <div className="hidden items-center space-x-2 sm:flex">
              <Button
                variant="outline"
                className="relative h-11 rounded-lg bg-transparent px-4"
              >
                <ShoppingCart className="size-6" />
                <span className="ml-2 hidden md:inline">Cart</span>
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
                  2
                </span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-lg bg-transparent"
              >
                <Heart className="size-6" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-lg bg-transparent"
              >
                <User className="size-6" />
              </Button>
              <Button className="h-10 w-[100px] rounded-3xl bg-[#E87A3F] px-4 text-sm font-semibold text-white hover:bg-[#d96d34] sm:h-11 sm:w-[135px] sm:px-6 sm:text-base">
                Sell
              </Button>
            </div>

            {/* Mobile Icons (outside dropdown) */}
            <div className="flex items-center space-x-2 sm:hidden">
              <Button
                variant="outline"
                size="icon"
                className="relative size-10 rounded-lg bg-transparent"
              >
                <ShoppingCart className="size-6" />
                <span className="ml-2 hidden md:inline">Cart</span>
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
                  2
                </span>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-10 rounded-lg bg-transparent"
              >
                <Heart className="size-6" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-10 rounded-lg bg-transparent"
              >
                <User className="size-6" />
              </Button>

              {/* Mobile Menu Button */}
              <button
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="size-6" />
                ) : (
                  <Menu className="size-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="hidden bg-white shadow-sm md:block">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-8">
              <Button
                variant="outline"
                className="h-12 rounded-lg border-gray-300 bg-transparent px-4"
              >
                <Menu className="mr-2 size-6" />
                <span className="font-medium">All Categories</span>
              </Button>
              <nav className="flex items-center space-x-8 text-base">
                <a
                  href="#"
                  className="border-b-2 border-[#E87A3F] pb-1 font-semibold text-[#E87A3F]"
                >
                  Women
                </a>
                <a href="#" className="hover:text-[#E87A3F]">
                  Men
                </a>
                <a href="#" className="hover:text-[#E87A3F]">
                  Kids
                </a>
                <a href="#" className="hover:text-[#E87A3F]">
                  Handbags
                </a>
                <a href="#" className="hover:text-[#E87A3F]">
                  Occasional
                </a>
              </nav>
            </div>
            <Button
              variant="outline"
              className="h-12 rounded-full border-[#FEF3EC] bg-[#FEF3EC] px-6 text-base font-medium text-[#E87A3F] hover:bg-[#fde8d9]"
            >
              Log in / Sign up
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white shadow-md sm:hidden">
            <nav className="flex flex-col space-y-3 p-4 text-gray-700">
              <a href="#" className="hover:text-[#E87A3F]">
                Women
              </a>
              <a href="#" className="hover:text-[#E87A3F]">
                Men
              </a>
              <a href="#" className="hover:text-[#E87A3F]">
                Kids
              </a>
              <a href="#" className="hover:text-[#E87A3F]">
                Handbags
              </a>
              <a href="#" className="hover:text-[#E87A3F]">
                Occasional
              </a>
              <hr className="my-2" />
              <a
                href="#"
                className="flex items-center space-x-2 hover:text-[#E87A3F]"
              >
                <ShoppingCart className="size-5" /> <span>Cart</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 hover:text-[#E87A3F]"
              >
                <Heart className="size-5" /> <span>Wishlist</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-2 hover:text-[#E87A3F]"
              >
                <User className="size-5" /> <span>Account</span>
              </a>
              <Button
                variant="outline"
                className="h-11 rounded-3xl border-[#FEF3EC] bg-[#FEF3EC] text-[#E87A3F] hover:bg-[#fde8d9]"
              >
                Log in / Sign up
              </Button>

              <Button className="h-11 rounded-3xl bg-[#E87A3F] px-6 text-base font-semibold text-white hover:bg-[#d96d34]">
                Sell
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="bg-white py-6">
        <div className="container mx-auto px-4">
          {/* Loading State */}
          {isLoading && (
            <div className="flex h-96 items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="size-12 animate-spin text-[#E87A3F]" />
                <p className="text-gray-600">Loading product details...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !isLoading && (
            <div className="flex h-96 items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-center">
                <AlertCircle className="size-12 text-red-500" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Failed to load product
                  </p>
                  <p className="text-sm text-gray-600">
                    {error.message || "Please try again later"}
                  </p>
                </div>
                <Button
                  onClick={() => window.location.reload()}
                  className="bg-[#E87A3F] hover:bg-[#d96d34]"
                >
                  Retry
                </Button>
              </div>
            </div>
          )}

          {/* Product Content */}
          {!isLoading && !error && product && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
              {/* Product Images */}
              <div className="w-full space-y-5">
                <div
                  className="relative mx-auto h-[280px] w-full sm:h-[360px] md:h-[420px] lg:h-[512px] lg:w-[614px]"
                  onClick={() => setCurrentImageIndex(-1)}
                >
                  <Image
                    src={
                      currentImageIndex >= 0
                        ? productImages[currentImageIndex]
                        : "/images/reading-lifestyle.png"
                    }
                    alt="Person reading book in casual lifestyle setting"
                    fill
                    className="rounded-lg object-cover"
                    style={{ transformOrigin: "center" }}
                    priority
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute bottom-3 right-3 size-9 rounded-full bg-white/80 shadow-md hover:bg-white sm:bottom-4 sm:right-4 sm:size-10"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <svg
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                      />
                    </svg>
                  </Button>
                </div>

                {/* Zoom Modal */}
                {isModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div
                      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                      onClick={() => setIsModalOpen(false)}
                    />
                    <div className="relative z-10 max-h-[90vh] max-w-4xl p-4">
                      <div className="relative">
                        <Image
                          src={
                            currentImageIndex >= 0
                              ? productImages[currentImageIndex]
                              : "/images/reading-lifestyle.png"
                          }
                          alt="Person reading book in casual lifestyle setting - Zoomed"
                          width={1200}
                          height={1000}
                          className="max-h-[80vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
                          priority
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute right-3 top-3 size-9 rounded-full bg-white/90 shadow-lg hover:bg-white sm:right-4 sm:top-4 sm:size-10"
                          onClick={() => setIsModalOpen(false)}
                        >
                          <svg
                            className="size-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative mx-auto flex w-full max-w-[614px] items-center justify-center gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-0 top-1/2 z-10 size-8 -translate-x-4 -translate-y-1/2 bg-white/80 hover:bg-white"
                    onClick={() =>
                      setCurrentImageIndex(Math.max(0, currentImageIndex - 1))
                    }
                  >
                    <ChevronLeft className="size-4" />
                  </Button>

                  <div className="flex justify-center gap-3 sm:gap-4">
                    {productImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`h-16 w-20 overflow-hidden rounded-lg border-2 sm:h-[92px] sm:w-28 md:h-[115px] md:w-32 ${
                          index === currentImageIndex
                            ? "border-orange-500"
                            : "border-gray-200"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`Product ${index + 1}`}
                          width={128}
                          height={115}
                          className="size-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute right-0 top-1/2 z-10 size-8 -translate-y-1/2 translate-x-4 bg-white/80 hover:bg-white"
                    onClick={() =>
                      setCurrentImageIndex(
                        Math.min(
                          productImages.length - 1,
                          currentImageIndex + 1
                        )
                      )
                    }
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Product Details */}
              <div className="flex-1 space-y-6">
                {/* Breadcrumb */}
                <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <a href="#" className="hover:text-gray-800">
                    Home
                  </a>
                  <span className="text-gray-400">›</span>
                  <a href="#" className="hover:text-gray-800">
                    Product
                  </a>
                  <span className="text-gray-400">›</span>
                  <a href="#" className="hover:text-gray-800">
                    Casual wear
                  </a>
                  <span className="text-gray-400">›</span>
                  <span className="font-medium text-[#E87A3F]">
                    Product detail
                  </span>
                </nav>

                <div className="flex items-center justify-between rounded-lg border p-2.5">
                  <div className="flex items-center space-x-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-sm font-medium text-white">
                      S
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Posted by</div>
                      <div className="font-medium text-gray-900">
                        Seller_Name_Here
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="size-5 text-gray-400" />
                </div>

                <div>
                  <h1 className="mb-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                    {product.title}
                  </h1>
                  <p className="text-gray-600">Product</p>
                </div>
                <div className="border-b border-gray-200"></div>

                {/* Pricing and Rating */}
                <div className="flex items-start space-x-6">
                  <div className="flex flex-col">
                    <div className="text-2xl font-bold text-gray-900 sm:text-3xl">
                      ${(product.priceCents / 100).toFixed(2)}
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Star className="size-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-yellow-500">
                          {averageRating > 0 ? averageRating.toFixed(1) : "N/A"}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-blue-600">
                        <MessageCircle className="size-4" />
                        <span className="text-sm">{totalReviews} Reviews</span>
                      </div>
                    </div>
                    {totalReviews > 0 && (
                      <div className="text-sm text-gray-600">
                        {totalReviews} customer
                        {totalReviews !== 1 ? "s have" : " has"} reviewed this
                        product.
                      </div>
                    )}
                  </div>
                </div>
                <div className="border-b border-gray-200"></div>

                {/* Size Selection */}
                <div>
                  <h3 className="mb-3 font-medium text-gray-900">
                    Choose a Size
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {sizes.map((size) => (
                      <label key={size} className="flex items-center">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          checked={selectedSize === size}
                          onChange={() => setSelectedSize(size)}
                          className="sr-only"
                        />
                        <div
                          className={`flex h-10 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-3 transition-colors sm:h-[40px] sm:px-4 ${
                            selectedSize === size
                              ? "bg-orange-50 text-orange-600"
                              : "border border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                          }`}
                          style={{ minWidth: "100px" }}
                        >
                          <div
                            className={`mr-2 flex size-4 items-center justify-center rounded-full border-2 ${
                              selectedSize === size
                                ? "border-orange-500 bg-orange-500"
                                : "border-gray-300"
                            }`}
                          >
                            {selectedSize === size && (
                              <div className="size-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <span className="text-sm">{size}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Quantity and Wishlist */}
                <div className="flex flex-wrap items-center gap-3 sm:space-x-4">
                  <div className="flex h-12 w-full items-center rounded-lg border border-gray-300 bg-white sm:h-14 sm:w-[225px]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-full w-10 items-center justify-center text-gray-600 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <span className="flex h-full flex-1 items-center justify-center font-medium">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-full w-10 items-center justify-center text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <Button
                    variant="outline"
                    className="flex h-12 w-full items-center space-x-2 border-gray-300 bg-white sm:h-14 sm:w-[234px]"
                  >
                    <Heart className="size-4" />
                    <span>Add to wish List</span>
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-row gap-3">
                  <Button className="flex h-12 flex-1 items-center justify-center space-x-2 rounded-full bg-[#E87A3F] text-white hover:bg-[#d96d34] sm:h-14">
                    <ShoppingCart className="size-5" />
                    <span className="font-medium">Add To Cart</span>
                  </Button>

                  <Button
                    variant="outline"
                    className="flex h-12 flex-1 items-center justify-center space-x-2 rounded-full border-gray-300 bg-white text-[#E87A3F] hover:bg-orange-50 sm:h-14 sm:w-[292px] sm:flex-none"
                  >
                    <MessageCircle className="size-4" />
                    <span>Message Seller</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {!isLoading && !error && product && (
        <>
          {/* Product Information Tabs */}
          <div className="bg-white py-12">
            <div className="container mx-auto px-4">
              <div className="overflow-x-auto border-b">
                <nav className="flex min-w-max space-x-6 sm:space-x-8">
                  {["Description", "Reviews"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`border-b-2 px-1 py-2 text-sm font-medium ${
                        activeTab === tab
                          ? "border-orange-500 text-orange-600"
                          : "border-transparent text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="py-8">
                {activeTab === "Description" && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="mb-4 text-lg font-bold sm:text-xl">
                        About Product
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {productFeatures.map((feature, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="bg-gray-100 text-gray-700"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-4 text-lg font-bold sm:text-xl">
                        Product Description
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        {product.description ? (
                          <p>{product.description}</p>
                        ) : (
                          <p className="text-gray-500">
                            No description available
                          </p>
                        )}
                        <div className="mt-4 space-y-2">
                          <p>
                            <span className="font-medium">Stock:</span>{" "}
                            {product.stock} available
                          </p>
                          <p>
                            <span className="font-medium">Status:</span>{" "}
                            {product.isActive ? "Active" : "Inactive"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "Reviews" && (
                  <div className="space-y-8">
                    {/* Loading State */}
                    {isLoadingReviews && (
                      <div className="flex h-32 items-center justify-center">
                        <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
                      </div>
                    )}

                    {!isLoadingReviews && (
                      <>
                        {/* Product Reviews */}
                        <div>
                          <h3 className="mb-6 text-lg font-bold sm:text-xl">
                            Customer Reviews
                          </h3>

                          <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
                            {/* Overall Rating */}
                            <div className="text-center">
                              <div className="mb-2 text-5xl font-bold text-gray-900">
                                {averageRating > 0
                                  ? averageRating.toFixed(1)
                                  : "N/A"}
                              </div>
                              <div className="mb-2 flex justify-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`size-5 ${
                                      star <= Math.round(averageRating)
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <div className="text-sm text-gray-600">
                                Based on {totalReviews} review
                                {totalReviews !== 1 ? "s" : ""}
                              </div>
                            </div>

                            {/* Rating Breakdown */}
                            <div className="space-y-2">
                              {getRatingBreakdown().map((rating) => (
                                <div
                                  key={rating.rating}
                                  className="flex items-center space-x-3"
                                >
                                  <div className="flex">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className={`size-4 ${
                                          star <= rating.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <div className="h-2 flex-1 rounded-full bg-gray-200">
                                    <div
                                      className="h-2 rounded-full bg-orange-400"
                                      style={{ width: `${rating.percentage}%` }}
                                    ></div>
                                  </div>
                                  <div className="w-12 text-sm text-gray-600">
                                    {rating.count} ({rating.percentage}%)
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Individual Reviews */}
                          {reviews.length === 0 ? (
                            <div className="py-12 text-center text-gray-500">
                              <p className="text-lg font-medium">
                                No reviews yet
                              </p>
                              <p className="text-sm">
                                Be the first to review this product!
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-6">
                              {reviews.map((review) => {
                                const initials = review.userId
                                  .slice(0, 2)
                                  .toUpperCase();
                                const daysAgo = Math.floor(
                                  (Date.now() -
                                    new Date(review.createdAt).getTime()) /
                                    (1000 * 60 * 60 * 24)
                                );

                                return (
                                  <div
                                    key={review.id}
                                    className="border-b border-gray-200 pb-6"
                                  >
                                    <div className="flex items-start space-x-4">
                                      <div className="flex size-10 items-center justify-center rounded-full bg-blue-600 font-medium text-white">
                                        {initials}
                                      </div>
                                      <div className="flex-1">
                                        <div className="mb-2 flex items-center justify-between">
                                          <div>
                                            <div className="font-medium text-gray-900">
                                              User {review.userId.slice(0, 8)}
                                              {review.isVerified && (
                                                <Badge className="ml-2 bg-green-100 text-green-800">
                                                  Verified
                                                </Badge>
                                              )}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                              <time datetime={review.createdAt} suppressHydrationWarning>
                                                {daysAgo === 0
                                                  ? "Today"
                                                  : `${daysAgo} day${
                                                      daysAgo > 1 ? "s" : ""
                                                    } ago`}
                                              </time>
                                            </div>
                                          </div>
                                          <div className="flex">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                              <Star
                                                key={star}
                                                className={`size-4 ${
                                                  star <= review.rating
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "text-gray-300"
                                                }`}
                                              />
                                            ))}
                                          </div>
                                        </div>
                                        {review.comment && (
                                          <p className="mb-3 text-sm text-gray-700">
                                            {review.comment}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Write a Review Section */}
                        {user ? (
                          <div className="rounded-lg bg-gray-50 p-6">
                            <h3 className="mb-6 text-lg font-bold sm:text-xl">
                              Write a Review
                            </h3>

                            {reviewError && (
                              <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                                <AlertCircle className="size-5 shrink-0" />
                                <span>{reviewError}</span>
                              </div>
                            )}

                            <form
                              onSubmit={async (e) => {
                                e.preventDefault();
                                setReviewError("");
                                setIsSubmittingReview(true);

                                try {
                                  await createReview({
                                    productId,
                                    rating: reviewRating,
                                    comment: reviewComment,
                                  });
                                  // Reset form
                                  setReviewRating(5);
                                  setReviewComment("");
                                  // Show success (you might want to use a toast notification)
                                  alert("Review submitted successfully!");
                                } catch (err) {
                                  setReviewError(
                                    err instanceof Error
                                      ? err.message
                                      : "Failed to submit review"
                                  );
                                } finally {
                                  setIsSubmittingReview(false);
                                }
                              }}
                              className="space-y-4"
                            >
                              {/* Rating */}
                              <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                  How is this Product?{" "}
                                  <span className="text-red-500">*</span>
                                </label>
                                <div className="flex space-x-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => setReviewRating(star)}
                                      className={`transition-colors ${
                                        star <= reviewRating
                                          ? "text-yellow-400"
                                          : "text-gray-300 hover:text-yellow-400"
                                      }`}
                                    >
                                      <Star
                                        className={`size-6 ${
                                          star <= reviewRating
                                            ? "fill-yellow-400"
                                            : ""
                                        }`}
                                      />
                                    </button>
                                  ))}
                                  <span className="ml-2 text-sm text-gray-600">
                                    ({reviewRating} star
                                    {reviewRating !== 1 ? "s" : ""})
                                  </span>
                                </div>
                              </div>

                              {/* Review Content */}
                              <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                  Your Review (Optional)
                                </label>
                                <textarea
                                  rows={4}
                                  value={reviewComment}
                                  onChange={(e) =>
                                    setReviewComment(e.target.value)
                                  }
                                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                                  placeholder="Share your thoughts about this product..."
                                ></textarea>
                              </div>

                              {/* Submit Button */}
                              <div>
                                <Button
                                  type="submit"
                                  disabled={isSubmittingReview}
                                  className="rounded-md bg-[#E87A3F] px-8 py-2 text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  {isSubmittingReview ? (
                                    <>
                                      <Loader2 className="mr-2 size-4 animate-spin" />
                                      Submitting...
                                    </>
                                  ) : (
                                    "Submit Review"
                                  )}
                                </Button>
                              </div>
                            </form>
                          </div>
                        ) : (
                          <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
                            <p className="mb-4 text-gray-700">
                              Please log in to write a review
                            </p>
                            <Link href="/signin">
                              <Button className="bg-[#E87A3F] hover:bg-[#d96d34]">
                                Sign In to Review
                              </Button>
                            </Link>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="mt-16 border-t bg-white">
        <div className="mx-auto max-w-[1920px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Logo and Description */}
            <div>
              <div className="mb-4">
                <h2 className="text-2xl font-bold">
                  <span className="text-[#E87A3F]">Souk</span>
                  <span className="text-[#008080]">Loop</span>
                </h2>
              </div>
              <p className="mb-1 text-sm leading-relaxed text-gray-600">
                Vivamus tristique odio sit amet velit semper, eu posuere turpis
                interdum.
              </p>
              <p className="mb-5 text-sm text-gray-600">Cras egestas purus</p>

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
                    />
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
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Products
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-black">
                SUPPORT
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Help & Support
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm text-gray-700 transition-colors hover:text-[#E87A3F]"
                  >
                    Help
                  </a>
                </li>
              </ul>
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
                  className="h-[46px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E87A3F] focus:outline-none focus:ring-1 focus:ring-[#E87A3F] sm:w-[304px]"
                />
                <Button className="h-[46px] w-full rounded-md border border-[#E87A3F] bg-[#E87A3F] text-sm font-medium text-white hover:bg-[#d96d34] sm:w-[149px]">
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
        <div className="bg-[#E87A3F] py-4 sm:py-6">
          <div className="mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
              <div className="flex flex-col items-center gap-2 text-[11px] text-white sm:text-xs md:flex-row md:gap-6">
                <span>Copyright © 2023 3legant. All rights reserved</span>
                <div className="flex items-center gap-4">
                  <a href="#" className="hover:underline">
                    Privacy Policy
                  </a>
                  <a href="#" className="hover:underline">
                    Terms & Conditions
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-2">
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
    </div>
  );
}
