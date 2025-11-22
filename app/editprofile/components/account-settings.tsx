"use client";

import { Edit, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import MyOrders from "./my-orders";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function AccountSettings() {
  const searchParams = useSearchParams();
  const [activeSection, setActiveSection] = useState(
    searchParams?.get("section") || "edit-profile"
  );
  const [isPrimaryPayment, setIsPrimaryPayment] = useState(false);
  const wishlistItems = [
    {
      id: 1,
      image: "/product-bag-1.png",
      title: "A timeless striped design meets tailored elegance...",
      originalPrice: "$199",
      currentPrice: "$99.9",
      inStock: true,
    },
    {
      id: 2,
      image: "/product-bag-2.png",
      title:
        "A timeless striped design meets tailored elegance A timeless striped design meets tailored elegance...",
      originalPrice: null,
      currentPrice: "$200.00",
      inStock: true,
    },
    {
      id: 3,
      image: "/product-bag-3.png",
      title: "A timeless striped design meets tailored elegance...",
      originalPrice: "$250.00",
      currentPrice: "$120.00",
      inStock: false,
    },
  ];

  // ✨ Inside your component
  const [animatingId, setAnimatingId] = useState<number | null>(null);
  const [toast, setToast] = useState(false);

  const handleAddToCart = (item: any) => {
    if (!item.inStock) return;

    setAnimatingId(item.id);

    // Simulate animation duration
    setTimeout(() => {
      addToCart({
        id: item.id,
        title: item.title,
        image: item.image,
        price: parseFloat(item.currentPrice.replace("$", "").trim()),
        originalPrice: item.originalPrice
          ? parseFloat(item.originalPrice.replace("$", "").trim())
          : undefined,
        quantity: 1,
      });

      setAnimatingId(null);
      setToast(true);
      setTimeout(() => setToast(false), 2500);
    }, 1200);
  };

  const [selectedMethod, setSelectedMethod] = useState("apple");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expireDate, setExpireDate] = useState("");
  const [cvc, setCvc] = useState("");

  const [streetAddress, setStreetAddress] = useState("");
  const [country, setCountry] = useState("us"); // Default: United States
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [saveAddress, setSaveAddress] = useState(false);

  // Form States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");
  const [region, setRegion] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shipDifferent, setShipDifferent] = useState(false);

  const { addToCart } = useCart();

  // U.S. States list
  const usStates = [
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

  // Example cities for each state
  const citiesByState: Record<string, string[]> = {
    California: ["Los Angeles", "San Diego", "San Francisco", "Sacramento"],
    Texas: ["Houston", "Dallas", "Austin", "San Antonio"],
    Florida: ["Miami", "Orlando", "Tampa", "Jacksonville"],
    NewYork: ["New York City", "Buffalo", "Rochester", "Albany"],
    Illinois: ["Chicago", "Naperville", "Peoria", "Springfield"],
    Washington: ["Seattle", "Tacoma", "Spokane", "Bellevue"],
    "District of Columbia": ["Washington D.C."],
    Massachusetts: ["Boston", "Cambridge", "Worcester"],
    "North Carolina": ["Charlotte", "Raleigh", "Durham"],
    Georgia: ["Atlanta", "Savannah", "Augusta"],
    // default fallback
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Step Navigation */}
      <div className="bg-white py-4 md:py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`
    mx-auto flex max-w-6xl snap-x snap-mandatory overflow-x-auto
    scroll-smooth pb-2 md:flex-wrap md:items-center
    md:justify-center md:gap-4 
  `}
          >
            {/* Step 1 - Edit Profile */}
            <div
              className={`flex h-16 w-[180px] shrink-0 cursor-pointer snap-start items-center 
                    rounded-2xl px-4 py-2 transition-colors md:h-20 
                    md:w-[216.8px] md:px-6 md:py-3 ${
                      activeSection === "edit-profile"
                        ? "border border-[#E87A3F] bg-[#FEF3EC]"
                        : "bg-gray-100"
                    }`}
              onClick={() => setActiveSection("edit-profile")}
            >
              <div
                className={`mr-2 flex size-6 items-center justify-center rounded-full text-xs font-semibold 
                      md:mr-3 md:size-8 md:text-sm ${
                        activeSection === "edit-profile"
                          ? "bg-[#E87A3F] text-white"
                          : "bg-gray-400 text-white"
                      }`}
              >
                1
              </div>
              <span
                className={`text-sm font-medium md:text-base ${
                  activeSection === "edit-profile"
                    ? "text-[#E87A3F]"
                    : "text-gray-600"
                }`}
              >
                Edit Profile
              </span>
            </div>

            {/* Step 2 - My Orders */}
            <div
              className={`flex h-16 w-[180px] shrink-0 cursor-pointer snap-start items-center 
                    rounded-2xl px-4 py-2 transition-colors md:h-20 
                    md:w-[216.8px] md:px-6 md:py-3 ${
                      activeSection === "my-orders"
                        ? "border border-[#E87A3F] bg-[#FEF3EC]"
                        : "bg-gray-100"
                    }`}
              onClick={() => setActiveSection("my-orders")}
            >
              <div
                className={`mr-2 flex size-6 items-center justify-center rounded-full text-xs font-semibold 
                      md:mr-3 md:size-8 md:text-sm ${
                        activeSection === "my-orders"
                          ? "bg-[#E87A3F] text-white"
                          : "bg-gray-400 text-white"
                      }`}
              >
                2
              </div>
              <span
                className={`text-sm font-medium md:text-base ${
                  activeSection === "my-orders"
                    ? "text-[#E87A3F]"
                    : "text-gray-600"
                }`}
              >
                My Orders
              </span>
            </div>

            {/* Step 3 - Wishlist */}
            <div
              className={`flex h-16 w-[180px] shrink-0 cursor-pointer snap-start items-center 
                    rounded-2xl px-4 py-2 transition-colors md:h-20 
                    md:w-[216.8px] md:px-6 md:py-3 ${
                      activeSection === "wishlist"
                        ? "border border-[#E87A3F] bg-[#FEF3EC]"
                        : "bg-gray-100"
                    }`}
              onClick={() => setActiveSection("wishlist")}
            >
              <div
                className={`mr-2 flex size-6 items-center justify-center rounded-full text-xs font-semibold 
                      md:mr-3 md:size-8 md:text-sm ${
                        activeSection === "wishlist"
                          ? "bg-[#E87A3F] text-white"
                          : "bg-gray-400 text-white"
                      }`}
              >
                3
              </div>
              <span
                className={`text-sm font-medium md:text-base ${
                  activeSection === "wishlist"
                    ? "text-[#E87A3F]"
                    : "text-gray-600"
                }`}
              >
                Wishlist
              </span>
            </div>

            {/* Step 4 - Address Book */}
            <div
              className={`flex h-16 w-[180px] shrink-0 cursor-pointer snap-start items-center 
                    rounded-2xl px-4 py-2 transition-colors md:h-20 
                    md:w-[216.8px] md:px-6 md:py-3 ${
                      activeSection === "address-book"
                        ? "border border-[#E87A3F] bg-[#FEF3EC]"
                        : "bg-gray-100"
                    }`}
              onClick={() => setActiveSection("address-book")}
            >
              <div
                className={`mr-2 flex size-6 items-center justify-center rounded-full text-xs font-semibold 
                      md:mr-3 md:size-8 md:text-sm ${
                        activeSection === "address-book"
                          ? "bg-[#E87A3F] text-white"
                          : "bg-gray-400 text-white"
                      }`}
              >
                4
              </div>
              <span
                className={`text-sm font-medium md:text-base ${
                  activeSection === "address-book"
                    ? "text-[#E87A3F]"
                    : "text-gray-600"
                }`}
              >
                Address Book
              </span>
            </div>

            {/* Step 5 - Payment Methods */}
            <div
              className={`flex h-16 w-[180px] shrink-0 cursor-pointer snap-start items-center 
                    rounded-2xl px-4 py-2 transition-colors md:h-20 
                    md:w-[216.8px] md:px-6 md:py-3 ${
                      activeSection === "payment-methods"
                        ? "border border-[#E87A3F] bg-[#FEF3EC]"
                        : "bg-gray-100"
                    }`}
              onClick={() => setActiveSection("payment-methods")}
            >
              <div
                className={`mr-2 flex size-6 shrink-0 items-center justify-center rounded-full text-xs 
                      font-semibold md:mr-3 md:size-8 md:text-sm ${
                        activeSection === "payment-methods"
                          ? "bg-[#E87A3F] text-white"
                          : "bg-gray-400 text-white"
                      }`}
              >
                5
              </div>
              <span
                className={`whitespace-nowrap text-sm font-medium md:text-base ${
                  activeSection === "payment-methods"
                    ? "text-[#E87A3F]"
                    : "text-gray-600"
                }`}
              >
                Payment Methods
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="py-6 md:py-8">
        {/* Profile Image - only show for Edit Profile section */}
        {activeSection === "edit-profile" && (
          <div className="mb-6 flex justify-center md:mb-8">
            <div className="relative">
              <div className="md:w-30 md:h-30 size-24 overflow-hidden rounded-full">
                <img
                  src="/profile-image.png"
                  alt="Profile"
                  className="size-full object-cover"
                />
              </div>
              <button className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-[#E87A3F] text-white transition-colors hover:bg-[#d96d34] md:size-8">
                <Edit className="size-3 md:size-4" />
              </button>
            </div>
          </div>
        )}

        {activeSection === "edit-profile" && (
          <div className="flex justify-center px-4 sm:px-6">
            <div className="h-auto w-full max-w-6xl rounded-lg bg-white p-4 shadow-sm md:min-h-[600px] md:p-6 lg:p-8">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 md:mb-6 md:text-xl">
                Billing Information
              </h2>

              <div className="space-y-4 md:space-y-6">
                {/* User Name and Company Name */}
                <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                  <div className="flex-1">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      User Name <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
                      <Input
                        placeholder="First name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                      />
                      <Input
                        placeholder="Last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Company Name{" "}
                      <span className="text-gray-400">(Optional)</span>
                    </label>
                    <Input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="Street Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="h-10 border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-12"
                  />
                </div>

                {/* Location Row */}
                <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
                  {/* Country */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <Select value={country} onValueChange={setCountry} required>
                      <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11">
                        <SelectValue placeholder="Select Country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">United States</SelectItem>
                        <SelectItem value="ca">Canada</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* State */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Region / State <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={region}
                      onValueChange={(val) => {
                        setRegion(val);
                        setCity("");
                      }}
                      required
                    >
                      <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11">
                        <SelectValue placeholder="Select State" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {usStates.map((stateName) => (
                          <SelectItem key={stateName} value={stateName}>
                            {stateName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* City */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      City <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={city}
                      onValueChange={setCity}
                      required
                      disabled={!region}
                    >
                      <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11">
                        <SelectValue
                          placeholder={
                            region ? "Select City" : "Select State first"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 overflow-y-auto">
                        {(citiesByState[region] || []).map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Zip Code */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Zip Code <span className="text-red-500">*</span>
                    </label>
                    <Input
                      placeholder="Enter zip code"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      required
                      className="h-10 w-full rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-10 border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-12"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="h-10 border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-12"
                    />
                  </div>
                </div>

                {/* Checkbox */}
                <div className="my-4 md:my-6">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="different-address"
                      checked={shipDifferent}
                      onCheckedChange={setShipDifferent}
                      className="border-gray-300 data-[state=checked]:border-[#E87A3F] data-[state=checked]:bg-[#E87A3F]"
                    />
                    <label
                      htmlFor="different-address"
                      className="cursor-pointer border-0 py-0 pr-0 text-sm text-gray-600"
                    >
                      Ship into different address
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row md:mt-12 md:gap-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFirstName("");
                      setLastName("");
                      setCompany("");
                      setAddress("");
                      setCountry("us");
                      setRegion("");
                      setCity("");
                      setZip("");
                      setEmail("");
                      setPhone("");
                      setShipDifferent(false);
                    }}
                    className="h-12 w-full rounded-lg border-gray-300 bg-[#F5F1ED] text-gray-700 hover:bg-gray-50 sm:w-[200px] md:h-14 md:w-[297px]"
                  >
                    Discard
                  </Button>

                  <Button
                    disabled={
                      !firstName ||
                      !lastName ||
                      !address ||
                      !country ||
                      !region ||
                      !city ||
                      !zip ||
                      !email ||
                      !phone
                    }
                    className={`h-12 w-full rounded-lg text-white sm:w-[200px] md:h-14 md:w-[297px] ${
                      !firstName ||
                      !lastName ||
                      !address ||
                      !country ||
                      !region ||
                      !city ||
                      !zip ||
                      !email ||
                      !phone
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-[#E87A3F] hover:bg-[#d96d34]"
                    }`}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === "address-book" && (
          <div className="flex justify-center px-4 sm:px-6">
            <div className="h-auto w-full max-w-6xl rounded-lg bg-white p-4 shadow-sm md:h-[500px] md:p-6 lg:p-8">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 md:mb-6 md:text-xl">
                Shipping Address
              </h2>

              <div className="space-y-4 md:space-y-6">
                {/* Street Address */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    STREET ADDRESS <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Street Address"
                    required
                    className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    COUNTRY <span className="text-red-500">*</span>
                  </label>
                  <Select
                    value={country}
                    onValueChange={(value) => setCountry(value)}
                    required
                  >
                    <SelectTrigger className="h-10 w-full rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11">
                      <SelectValue placeholder="Country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Town/City */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    TOWN / CITY <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Town / City"
                    required
                    className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                  />
                </div>

                {/* State and Zip Code */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      STATE <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="State"
                      required
                      className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      ZIP CODE <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="Zip Code"
                      required
                      className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                    />
                  </div>
                </div>

                {/* Save Address Checkbox */}
                <div className="my-4 md:my-6">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="save-address"
                      checked={saveAddress}
                      onCheckedChange={setSaveAddress}
                      className="border-gray-300 data-[state=checked]:border-[#E87A3F] data-[state=checked]:bg-[#E87A3F]"
                    />
                    <label
                      htmlFor="save-address"
                      className="cursor-pointer text-sm text-gray-600"
                    >
                      Save address details for next time (optional)
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row md:mt-12 md:gap-4">
                  <Button
                    variant="outline"
                    className="h-12 w-full rounded-lg border-gray-300 bg-[#F5F1ED] text-gray-700 hover:bg-gray-50 sm:w-[200px] md:h-14 md:w-[297px]"
                    onClick={() => {
                      setStreetAddress("");
                      setCountry("us");
                      setCity("");
                      setState("");
                      setZip("");
                      setSaveAddress(false);
                    }}
                  >
                    Discard
                  </Button>

                  <Button
                    disabled={
                      !streetAddress || !country || !city || !state || !zip
                    }
                    className={`h-12 w-full rounded-lg text-white sm:w-[200px] md:h-14 md:w-[297px] ${
                      !streetAddress || !country || !city || !state || !zip
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-[#E87A3F] hover:bg-[#d96d34]"
                    }`}
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === "payment-methods" && (
          <>
            <div className="flex justify-center px-4 sm:px-6">
              <div className="min-h-[500px] w-full max-w-6xl rounded-lg bg-white p-4 shadow-sm md:min-h-[700px] md:p-6 lg:p-8">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 md:mb-6 md:text-xl">
                  Payment Option
                </h2>

                <div className="space-y-6 md:space-y-8">
                  {/* Payment Options */}
                  <div className="mx-auto h-auto w-full md:h-[124px]">
                    <div className="grid h-full grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                      {[
                        {
                          id: "master",
                          label: "Master Card",
                          icon: "/icons/mastercard-icon.png",
                        },
                        {
                          id: "apple",
                          label: "Apple Pay",
                          icon: "/icons/apple-pay-icon.png",
                        },
                        {
                          id: "crypto",
                          label: "Crypto Wallet",
                          icon: "icons/bitcoin-final.png",
                        },
                        {
                          id: "paypal",
                          label: "PayPal",
                          icon: "icons/paypal-final.png",
                        },
                      ].map((method) => (
                        <div
                          key={method.id}
                          onClick={() => setSelectedMethod(method.id)}
                          className={`relative flex h-24 w-full cursor-pointer flex-col items-center justify-center rounded-lg border p-2 transition-all md:h-[124px]
                    ${
                      selectedMethod === method.id
                        ? "border-[#E87A3F] bg-orange-50"
                        : "border-gray-200 bg-gray-50 hover:border-[#E87A3F]"
                    }`}
                        >
                          <img
                            src={method.icon}
                            alt={method.label}
                            className="mb-1 size-6 md:mb-2 md:size-8"
                          />
                          <span className="text-center text-xs font-medium text-gray-700 md:text-sm">
                            {method.label}
                          </span>

                          {selectedMethod === method.id && (
                            <img
                              src="/star-icon.png"
                              alt="Selected"
                              className="absolute right-2 top-2 size-3 md:size-4"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Form */}
                  <div className="space-y-4 md:space-y-6">
                    {/* Name on Card */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Name on Card
                      </label>
                      <Input
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                        className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                      />
                    </div>

                    {/* Card Number */}
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Card Number
                      </label>
                      <Input
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                        className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                      />
                    </div>

                    {/* Expiry + CVC */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Expire Date
                        </label>
                        <Input
                          placeholder="MM/YY"
                          value={expireDate}
                          onChange={(e) => setExpireDate(e.target.value)}
                          required
                          className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          CVC
                        </label>
                        <Input
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          required
                          className="h-10 rounded-lg border-gray-300 focus:border-[#E87A3F] focus:ring-[#E87A3F] md:h-11"
                        />
                      </div>
                    </div>

                    {/* Primary Toggle */}
                    <div className="mt-4 md:mt-6">
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => setIsPrimaryPayment(!isPrimaryPayment)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#E87A3F] focus:ring-offset-2 ${
                            isPrimaryPayment ? "bg-[#E87A3F]" : "bg-gray-200"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              isPrimaryPayment
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                        <label className="cursor-pointer text-sm font-medium text-gray-700">
                          Set as Primary Payment Method
                        </label>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600">
                      • We will send you an order detail to your email after
                      successful payment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="mt-4 flex justify-center px-4 sm:px-6 md:mt-6">
              <div className="flex w-full max-w-6xl flex-col justify-end gap-3 sm:flex-row md:gap-4">
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-lg border-gray-300 bg-[#F5F1ED] text-gray-700 hover:bg-gray-50 sm:w-[200px] md:h-14 md:w-[297px]"
                  onClick={() => {
                    setCardName("");
                    setCardNumber("");
                    setExpireDate("");
                    setCvc("");
                    setSelectedMethod("apple");
                    setIsPrimaryPayment(false);
                  }}
                >
                  Discard
                </Button>

                <Button
                  disabled={
                    !cardName ||
                    !cardNumber ||
                    !expireDate ||
                    !cvc ||
                    !selectedMethod
                  }
                  className={`h-12 w-full rounded-lg text-white sm:w-[200px] md:h-14 md:w-[297px] ${
                    !cardName ||
                    !cardNumber ||
                    !expireDate ||
                    !cvc ||
                    !selectedMethod
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-[#E87A3F] hover:bg-[#d96d34]"
                  }`}
                >
                  Save
                </Button>
              </div>
            </div>
          </>
        )}

        {/* Placeholder sections for other steps */}
        {activeSection === "my-orders" && (
          <div className="flex justify-center px-4 sm:px-6">
            <div className="w-full max-w-6xl rounded-lg bg-white p-4 shadow-sm md:p-6 lg:p-8">
              <MyOrders />
            </div>
          </div>
        )}

        {activeSection === "wishlist" && (
          <div className="flex justify-center px-4 sm:px-6">
            <div className="w-full max-w-6xl">
              <h2 className="mb-6 text-xl font-bold text-gray-900 md:mb-8 md:text-2xl">
                Wishlist
              </h2>

              <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                {/* Table Header - Hidden on mobile */}
                <div className="hidden bg-gray-50 px-4 py-3 md:block md:px-6 md:py-4">
                  <div className="grid grid-cols-12 gap-4 text-sm font-medium uppercase tracking-wider text-gray-700">
                    <div className="col-span-6">PRODUCTS</div>
                    <div className="col-span-2">PRICE</div>
                    <div className="col-span-2">STOCK STATUS</div>
                    <div className="col-span-2">ACTIONS</div>
                  </div>
                </div>

                {/* Wishlist Items */}
                <div className="divide-y divide-gray-200">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="p-4 md:px-6">
                      <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12 md:gap-4">
                        {/* Product Info */}
                        <div className="col-span-1 flex items-center space-x-3 md:col-span-6 md:space-x-4">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            className="size-16 shrink-0 rounded-lg object-cover md:size-[72px]"
                          />
                          <p className="line-clamp-2 text-sm text-gray-900">
                            {item.title}
                          </p>
                        </div>

                        {/* Price */}
                        <div className="col-span-1 mt-2 flex justify-between md:col-span-2 md:mt-0 md:block">
                          <span className="text-xs text-gray-500 md:hidden">
                            Price:
                          </span>
                          <div className="flex items-center space-x-2">
                            {item.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">
                                {item.originalPrice}
                              </span>
                            )}
                            <span className="text-sm font-semibold text-gray-900">
                              {item.currentPrice}
                            </span>
                          </div>
                        </div>

                        {/* Stock Status */}
                        <div className="col-span-1 mt-2 flex justify-between md:col-span-2 md:mt-0 md:block">
                          <span className="text-xs text-gray-500 md:hidden">
                            Stock:
                          </span>
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                              item.inStock
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {item.inStock ? "IN STOCK" : "OUT OF STOCK"}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-1 mt-3 flex items-center justify-between space-x-2 md:col-span-2 md:mt-0 md:flex">
                          <div className="relative w-full md:w-[166px]">
                            <Button
                              onClick={() => handleAddToCart(item)}
                              disabled={
                                !item.inStock || animatingId === item.id
                              }
                              className={`relative overflow-hidden h-10 w-full rounded-lg text-xs font-medium md:h-12 md:text-sm flex items-center justify-center gap-2 ${
                                item.inStock
                                  ? "bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                                  : "cursor-not-allowed bg-gray-300 text-gray-500"
                              }`}
                            >
                              <ShoppingCart className="mr-1 size-3 md:mr-2 md:size-4" />
                              {animatingId === item.id
                                ? "ADDING..."
                                : "ADD TO CART"}

                              {/* ✨ Shimmer animation overlay */}
                              {animatingId === item.id && (
                                <motion.div
                                  initial={{ x: "-100%" }}
                                  animate={{ x: "100%" }}
                                  transition={{
                                    duration: 1.2,
                                    ease: "easeInOut",
                                  }}
                                  className="absolute inset-0 bg-white/50"
                                />
                              )}
                            </Button>
                          </div>

                          <button className="flex size-8 items-center justify-center text-gray-400 transition-colors hover:text-gray-600">
                            <X className="size-4 md:size-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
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

      <div className="h-16 md:h-[100px]"></div>

      <style jsx>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
