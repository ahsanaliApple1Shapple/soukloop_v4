"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Heart,
  Loader2,
  AlertCircle,
  Menu,
  X,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import * as SliderPrimitive from "@radix-ui/react-slider";
import Image from "next/image";
import Link from "next/link";
import { useProducts } from "@/src/hooks/useProducts";
import { useCart } from "../../context/CartContext";
import { motion, AnimatePresence } from "framer-motion"; // 👈 add this import at the top

// ✅ Reusable Price Slider
function PriceSlider({
  value,
  onValueChange,
}: {
  value: number[];
  onValueChange: (val: number[]) => void;
}) {
  return (
    <SliderPrimitive.Root
      value={value}
      onValueChange={onValueChange}
      max={1000}
      step={10}
      className="relative flex w-full touch-none select-none items-center"
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-gray-200">
        <SliderPrimitive.Range className="absolute h-full bg-[#E87A3F]" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full border-2 border-[#E87A3F] bg-white shadow focus:outline-none focus:ring-2 focus:ring-[#E87A3F]" />
    </SliderPrimitive.Root>
  );
}

// ✅ States list
const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
  "District of Columbia",
  "American Samoa",
  "Guam",
  "Northern Mariana Islands",
  "Puerto Rico",
  "United States Minor Outlying Islands",
  "Virgin Islands, U.S.",
];

// ✅ Local Dummy Fallback Data
const dummyProducts = [
  {
    id: 1,
    title: "Floral Summer Dress",
    description: "Lightweight cotton floral dress for summer outings.",
    price: 89.99,
    originalPrice: 129.99,
    image: "/women-dress.png",
    category: "women",
    brand: "Zara",
    size: "M",
    condition: "brand-new",
    onSale: true,
  },
  {
    id: 2,
    title: "Elegant Silk Blouse",
    description: "Premium silk blouse in cream shade.",
    price: 109.99,
    originalPrice: 139.99,
    image: "/women-blouse.png",
    category: "women",
    brand: "H&M",
    size: "S",
    condition: "like-new",
    onSale: false,
  },
  {
    id: 3,
    title: "Men’s Denim Jacket",
    description: "Classic blue denim jacket for casual wear.",
    price: 159.99,
    originalPrice: 199.99,
    image: "/men-denim-jacket.png",
    category: "men",
    brand: "Levi’s",
    size: "L",
    condition: "used-good",
    onSale: true,
  },
  {
    id: 4,
    title: "Formal Shirt",
    description: "Crisp white shirt ideal for office and events.",
    price: 69.99,
    originalPrice: 89.99,
    image: "/men-shirt.png",
    category: "men",
    brand: "Calvin Klein",
    size: "M",
    condition: "brand-new",
    onSale: false,
  },
  {
    id: 5,
    title: "Boys Cartoon Hoodie",
    description: "Soft cotton hoodie with fun cartoon print.",
    price: 49.99,
    originalPrice: 69.99,
    image: "/kids-hoodie.png",
    category: "kids",
    brand: "Gap Kids",
    size: "S",
    condition: "brand-new",
    onSale: false,
  },
  {
    id: 6,
    title: "Girls Party Dress",
    description: "Adorable lace party dress for girls.",
    price: 79.99,
    originalPrice: 99.99,
    image: "/kids-dress.png",
    category: "kids",
    brand: "OshKosh",
    size: "XS",
    condition: "brand-new",
    onSale: true,
  },
  {
    id: 7,
    title: "Classic Leather Tote",
    description: "Spacious brown leather tote for daily use.",
    price: 199.99,
    originalPrice: 249.99,
    image: "/handbag-leather-tote.png",
    category: "handbags",
    brand: "Michael Kors",
    size: "Large",
    condition: "brand-new",
    onSale: true,
  },
  {
    id: 8,
    title: "Mini Crossbody Bag",
    description: "Trendy small crossbody bag with golden chain.",
    price: 129.99,
    originalPrice: 149.99,
    image: "/handbag-crossbody.png",
    category: "handbags",
    brand: "Gucci",
    size: "Small",
    condition: "like-new",
    onSale: false,
  },
  {
    id: 9,
    title: "Sequin Evening Gown",
    description: "Elegant gown perfect for evening occasions.",
    price: 349.99,
    originalPrice: 399.99,
    image: "/occasion-gown.png",
    category: "occasional",
    brand: "Dior",
    size: "M",
    condition: "brand-new",
    onSale: false,
  },
  {
    id: 10,
    title: "Men’s Blazer",
    description: "Tailored fit blazer for formal gatherings.",
    price: 279.99,
    originalPrice: 329.99,
    image: "/occasion-blazer.png",
    category: "occasional",
    brand: "Armani",
    size: "L",
    condition: "like-new",
    onSale: true,
  },
];

export default function SearchResults() {
  const searchParams = useSearchParams();
  const categoryFromURL = searchParams.get("category") || "women";

  // State management
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [brandQuery, setBrandQuery] = useState("");
  const [condition, setCondition] = useState("all");
  const [size, setSize] = useState("all");
  const [onSale, setOnSale] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedState, setSelectedState] = useState("Select State");
  const [stateDropdownOpen, setStateDropdownOpen] = useState(false);

  // Fetch from backend
  const { data: apiProducts, isLoading, error } = useProducts({});
  const backendProducts = apiProducts?.items?.length ? apiProducts.items : [];

  // Dynamic options
  const filterOptions = {
    women: {
      categories: ["all", "dresses", "tops", "jeans", "accessories"],
      sizes: ["all", "XS", "S", "M", "L", "XL"],
      conditions: ["all", "brand-new", "like-new", "used-good"],
    },
    men: {
      categories: ["all", "shirts", "jackets", "pants", "shoes"],
      sizes: ["all", "S", "M", "L", "XL", "XXL"],
      conditions: ["all", "brand-new", "used-good", "used-excellent"],
    },
    kids: {
      categories: ["all", "toys", "clothing", "shoes"],
      sizes: ["all", "XS", "S", "M"],
      conditions: ["all", "brand-new"],
    },
    handbags: {
      categories: ["all", "tote", "crossbody", "clutch", "shoulder"],
      sizes: ["all", "Small", "Medium", "Large"],
      conditions: ["all", "brand-new", "like-new"],
    },
    occasional: {
      categories: ["all", "formal", "party", "wedding"],
      sizes: ["all", "S", "M", "L", "XL"],
      conditions: ["all", "brand-new", "like-new"],
    },
  };
  const options = filterOptions[categoryFromURL as keyof typeof filterOptions];

  // Use API products if available, else dummy data
  const productsSource = backendProducts.length
    ? backendProducts
    : dummyProducts;

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return productsSource.filter((p: any) => {
      const price = p.price ?? p.priceCents / 100;
      const matchesCategory =
        categoryFromURL === "all" || p.category === categoryFromURL;
      const matchesSearch = p.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesBrand =
        !brandQuery ||
        p.brand?.toLowerCase().includes(brandQuery.toLowerCase());
      const matchesCondition = condition === "all" || p.condition === condition;
      const matchesSize = size === "all" || p.size === size;
      const matchesOnSale = !onSale || p.onSale;
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
      return (
        matchesCategory &&
        matchesSearch &&
        matchesBrand &&
        matchesCondition &&
        matchesSize &&
        matchesOnSale &&
        matchesPrice
      );
    });
  }, [
    productsSource,
    categoryFromURL,
    searchQuery,
    brandQuery,
    condition,
    size,
    onSale,
    priceRange,
  ]);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const { addToCart } = useCart();

  // ✨ Animation + toast states
  const [animatingId, setAnimatingId] = useState<number | null>(null);
  const [toast, setToast] = useState(false);

  // ✨ Handle Add to Cart with animation + CartContext
  const handleAddToCart = (product: any) => {
    setAnimatingId(product.id);

    // simulate animation delay
    setTimeout(() => {
      addToCart({
        id: product.id,
        title: product.title,
        description: product.description,
        image: product.image,
        price: Number(product.price),
        originalPrice: Number(product.originalPrice),
      });

      setAnimatingId(null);
      setToast(true);
      setTimeout(() => setToast(false), 2500);
    }, 1200);
  };

  // ✅ Filters UI
  const FilterUI = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
        {options.categories.map((cat) => (
          <label key={cat} className="flex items-center mb-2">
            <input
              type="radio"
              name="category"
              value={cat}
              checked={categoryFromURL === cat}
              onChange={() => {}}
              className="mr-3"
            />
            <span className="text-gray-700">
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </span>
          </label>
        ))}
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Brand</h3>
        <Input
          placeholder="Brand name"
          value={brandQuery}
          onChange={(e) => setBrandQuery(e.target.value)}
          className="h-10 border-gray-300 pl-3 focus:ring-[#E87A3F]"
        />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Condition</h3>
        {options.conditions.map((c) => (
          <label key={c} className="flex items-center mb-2">
            <input
              type="radio"
              name="condition"
              value={c}
              checked={condition === c}
              onChange={(e) => setCondition(e.target.value)}
              className="mr-3"
            />
            <span className="text-gray-700">
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </span>
          </label>
        ))}
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Size</h3>
        <div className="flex flex-wrap gap-2">
          {options.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-md px-3 py-1 text-sm ${
                size === s
                  ? "bg-[#E87A3F] text-white"
                  : "border border-gray-300 text-gray-700 hover:border-[#E87A3F]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Price</h3>
        <PriceSlider
          value={priceRange}
          onValueChange={(val) => setPriceRange(val)}
        />
        <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-900">On sale</span>
        <input
          type="checkbox"
          checked={onSale}
          onChange={(e) => setOnSale(e.target.checked)}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔍 Search Bar Section */}
      <div className="bg-gray-50 py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-4 lg:flex-row relative">
            {/* ✅ State Dropdown */}
            <div
              className="flex h-12 w-full max-w-md items-center space-x-2 rounded-full border border-gray-300 bg-white px-4 py-3 sm:h-14 lg:h-14 lg:max-w-lg cursor-pointer relative"
              onClick={() => setStateDropdownOpen((prev) => !prev)}
            >
              <div className="flex size-4 shrink-0 items-center justify-center rounded-full border border-gray-300 sm:size-5 lg:size-6">
                <div className="size-2 rounded-full bg-gray-400 sm:size-2.5 lg:size-3"></div>
              </div>
              <span className="truncate text-sm text-gray-700 sm:text-base">
                {selectedState}
              </span>
              <ChevronDown className="ml-auto size-3 shrink-0 text-gray-500 sm:size-4" />

              {stateDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 z-50 w-full max-h-60 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-md">
                  {US_STATES.map((state) => (
                    <div
                      key={state}
                      onClick={() => {
                        setSelectedState(state);
                        setStateDropdownOpen(false);
                      }}
                      className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    >
                      {state}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ✅ Search Bar (Functional) */}
            <div className="relative w-full max-w-md lg:max-w-lg">
              <Input
                type="text"
                placeholder="Find cars, fashion, Grocery and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 w-full rounded-full border border-gray-300 pl-4 pr-12 text-sm focus:border-[#E87A3F] focus:ring-1 focus:ring-[#E87A3F] sm:h-14 sm:text-base lg:h-14"
              />
              <Search className="absolute right-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
            </div>

            <Button className="h-12 w-full max-w-xs rounded-full bg-[#E87A3F] text-sm font-medium text-white hover:bg-[#d96d34] sm:h-14 sm:max-w-sm sm:text-base lg:h-14 lg:w-48">
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8 flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-700 lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl capitalize">
            {categoryFromURL} products
          </h1>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="hidden w-64 shrink-0 lg:block">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  className="text-sm font-medium text-[#E87A3F] hover:underline"
                  onClick={() => window.location.reload()}
                >
                  Clear all
                </button>
              </div>
              <FilterUI />
            </div>
          </div>

          {/* Mobile Filters Drawer */}
          {filtersOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                onClick={() => setFiltersOpen(false)}
              />
              <div className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-5 lg:hidden">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Filters
                  </h2>
                  <button
                    onClick={() => setFiltersOpen(false)}
                    className="inline-flex size-9 items-center justify-center rounded-md border border-gray-200"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <FilterUI />
              </div>
            </>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading && (
              <div className="col-span-full flex h-64 items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="size-10 animate-spin text-[#E87A3F]" />
                  <p className="text-gray-600">Loading products...</p>
                </div>
              </div>
            )}

            {error && !isLoading && (
              <div className="col-span-full flex h-64 items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-center">
                  <AlertCircle className="size-10 text-red-500" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      Failed to load products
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

            {!isLoading && !error && paginatedProducts.length === 0 && (
              <div className="col-span-full flex h-64 items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-center">
                  <Search className="size-10 text-gray-400" />
                  <div>
                    <p className="font-semibold text-gray-900">
                      No products found
                    </p>
                    <p className="text-sm text-gray-600">
                      Try adjusting your filters
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Product Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {!isLoading &&
                !error &&
                paginatedProducts.map((product: any) => (
                  <Link
                    key={product.id}
                    href={`/productdetails?id=${product.id}`}
                    className="bg-white rounded-lg shadow-sm hover:shadow-md overflow-hidden transition-shadow"
                  >
                    <div className="relative">
                      <Image
                        src={
                          product.image || "/white-quilted-butterfly-bag.png"
                        }
                        alt={product.title}
                        width={500}
                        height={500}
                        className="h-64 w-full object-cover"
                      />
                      <button className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-50">
                        <Heart className="size-5 fill-current text-[#E87A3F]" />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">
                          $
                          {(
                            (product.priceCents ?? product.price * 100) / 100
                          ).toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {product.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {product.description || "No description available"}
                      </p>
                      {/* <Button className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#e0622c] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c55424] sm:px-14 sm:py-4 sm:text-base">
                        Add to cart
                        <ShoppingCart className="size-5 opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Button> */}

                      {/* ✅ Animated Add-to-Cart Button */}
                      <div className="relative">
                        <Button
                          onClick={() => handleAddToCart(product)}
                          disabled={animatingId === product.id}
                          className="relative overflow-hidden flex w-full items-center justify-center gap-2 rounded-lg bg-[#E87A3F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d96d34]"
                        >
                          {animatingId === product.id
                            ? "Adding..."
                            : "Add to cart"}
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
                  </Link>
                ))}
            </div>

            {/* Pagination */}
            {paginatedProducts.length > 0 && (
              <div className="mt-10 flex justify-center items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                  className="flex items-center gap-1 disabled:opacity-50"
                >
                  <ChevronLeft className="size-4" /> Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <Button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`size-8 ${
                      currentPage === i + 1
                        ? "bg-[#E87A3F] text-white"
                        : "border border-gray-300 text-gray-700"
                    }`}
                  >
                    {i + 1}
                  </Button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="flex items-center gap-1 disabled:opacity-50"
                >
                  Next <ChevronRight className="size-4" />
                </button>
              </div>
            )}
          </div>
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
    </div>
  );
}
