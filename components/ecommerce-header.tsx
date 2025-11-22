"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "../app/context/CartContext";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import AuthPopup from "../app/signin/components/auth-popup";

import {
  LogOut,
  Check,
  ChevronDown,
  Heart,
  Info,
  Menu,
  ShoppingCart,
  User,
  X,
  ChevronRight,
  Bell,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/src/hooks/useAuth";
import { useNotifications } from "@/src/hooks/useNotifications";

export default function EcommerceHeader() {
  const { cartItems, removeFromCart } = useCart();

  const [showAuth, setShowAuth] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("women");
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [showCurrencyPopup, setShowCurrencyPopup] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showLanguagePopup, setShowLanguagePopup] = useState(false);

  const currencyPopupRef = useRef<HTMLDivElement>(null);
  const languagePopupRef = useRef<HTMLDivElement>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const cartRef = useRef<HTMLDivElement>(null); // Ref for the modal

  // ✅ Fix: Close popup only when clicking outside (not on remove)
  // useEffect(() => {
  //   function handleClickOutside(event: MouseEvent) {
  //     if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
  //       closeCart();
  //     }
  //   }
  //   if (isCartOpen) document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, [isCartOpen]);

  // ✅ CART COUNT (total quantity or number of items)
  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const mockCartItems = [
    {
      id: "1",
      image: "/images/handbag-brown.png",
      title: "A timeless striped design meets tailored elegance...",
      price: 29.99,
      quantity: 2,
    },
    {
      id: "2",
      image: "/images/handbag-pink.png",
      title: "A timeless striped design meets tailored elegance...",
      price: 29.99,
      quantity: 1,
    },
  ];

  const totalItems = mockCartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const subtotal = 2038.0;

  // close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        currencyPopupRef.current &&
        !currencyPopupRef.current.contains(event.target as Node)
      ) {
        setShowCurrencyPopup(false);
      }
      if (
        languagePopupRef.current &&
        !languagePopupRef.current.contains(event.target as Node)
      ) {
        setShowLanguagePopup(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // ✅ Only close if click target is OUTSIDE the cart popup
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        closeCart();
      }
    }

    if (isCartOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isCartOpen]);

  // set active category based on URL
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setActiveCategory(cat.toLowerCase());
  }, [searchParams]);

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    router.push(`/products?category=${category}`);
  };

  const categories = ["women", "men", "kids", "handbags", "occasional"];

  const currencies = [{ code: "USD", name: "Dollar (USD)" }];

  const languages = [
    { code: "en", name: "English", flag: "/icons/us-flag.png" },
  ];

  const menuItems = [
    {
      icon: "/icons/dashboard.png",
      label: "Dashboard",
      href: "/userdashboard",
    },
    {
      icon: "/icons/account-settings.png",
      label: "Account settings",
      href: "/editprofile",
    },
    {
      icon: "/icons/notification.png",
      label: "Notifications",
      href: "/notifications",
    },
    {
      icon: "/icons/price.png",
      label: "Price Plans",
      href: "/pricing",
    },

    {
      icon: "/icons/notification-settings.png",
      label: "Refunds & Returns",
      href: "/refundsandreturns",
    },
    {
      icon: "/icons/my-orders.png",
      label: "My Orders",
      href: "/editprofile?section=my-orders",
    },
    {
      icon: "/icons/track-order.png",
      label: "Track Order",
      href: "/trackorders",
    },
    { icon: "/icons/rewards.png", label: "Rewards", href: "/rewardpoints" },
    { icon: "/icons/chat-box.png", label: "Chat box", href: "/chats" },
  ];

  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);

  // Close dropdown when clicking outside (for mobile)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const dropdown = document.querySelector(".categories-dropdown");
      const button = document.querySelector(".categories-button");
      if (
        dropdown &&
        button &&
        !dropdown.contains(event.target as Node) &&
        !button.contains(event.target as Node)
      ) {
        setShowCategoriesDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // replace code from V2

  const { user, logout, isLoading } = useAuth();
  const {
    notifications,
    unreadCount,
    isLoading: isLoadingNotifications,
    markAllRead,
    getRecentNotifications,
  } = useNotifications();

  const [showNotifications, setShowNotifications] = useState(false);
  const [isMarkingRead, setIsMarkingRead] = useState(false);
  const notificationRef = useRef<HTMLDivElement | null>(null);

  // ✅ Close profile dropdown on outside click
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       dropdownRef.current &&
  //       !dropdownRef.current.contains(event.target as Node)
  //     ) {
  //       setShowProfile(false);
  //     }
  //   };
  //   if (showProfile) {
  //     document.addEventListener("mousedown", handleClickOutside);
  //   }
  //   return () => {
  //     document.removeEventListener("mousedown", handleClickOutside);
  //   };
  // }, [showProfile]);

  // close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        currencyPopupRef.current &&
        !currencyPopupRef.current.contains(event.target as Node)
      ) {
        setShowCurrencyPopup(false);
      }
      if (
        languagePopupRef.current &&
        !languagePopupRef.current.contains(event.target as Node)
      ) {
        setShowLanguagePopup(false);
      }
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMarkAllRead = async () => {
    setIsMarkingRead(true);
    try {
      await markAllRead();
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    } finally {
      setIsMarkingRead(false);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    if (diffMins < 10080) return `${Math.floor(diffMins / 1440)}d ago`;
    return date.toLocaleDateString();
  };

  return (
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
            {/* Language dropdown */}
            <div className="relative" ref={languagePopupRef}>
              <div
                className="flex cursor-pointer items-center space-x-1 hover:opacity-80"
                onClick={() => setShowLanguagePopup(!showLanguagePopup)}
              >
                <span>
                  {selectedLanguage === "English" ? "Eng" : selectedLanguage}
                </span>
                <ChevronDown className="size-4" />
              </div>

              {showLanguagePopup && (
                <div
                  className="absolute top-full sm:right-0 z-50 mt-2 border border-gray-200 bg-white shadow-lg"
                  style={{
                    width: "200px",
                    borderRadius: "6px",
                    padding: "8px 0",
                  }}
                >
                  <div className="flex flex-col">
                    {languages.map((language) => (
                      <div
                        key={language.code}
                        className="flex cursor-pointer items-center gap-3 transition-colors hover:bg-[#fdf7f4]"
                        style={{
                          width: "100%",
                          height: "40px",
                          padding: "6px 12px",
                        }}
                        onClick={() => {
                          setSelectedLanguage(language.name);
                          setShowLanguagePopup(false);
                        }}
                      >
                        <Image
                          src={language.flag}
                          alt={`${language.name} flag`}
                          width={20}
                          height={20}
                          className="rounded-full object-cover"
                        />
                        <span
                          className={`text-sm font-medium ${
                            selectedLanguage === language.name
                              ? "text-orange-500"
                              : "text-gray-600"
                          }`}
                        >
                          {language.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Currency dropdown */}
            <div className="relative" ref={currencyPopupRef}>
              <div
                className="flex cursor-pointer items-center space-x-1 hover:opacity-80"
                onClick={() => setShowCurrencyPopup(!showCurrencyPopup)}
              >
                <span>{selectedCurrency}</span>
                <ChevronDown className="size-4" />
              </div>

              {showCurrencyPopup && (
                <div
                  className="absolute top-full sm:right-0 z-50 mt-2 border border-gray-200 bg-white shadow-lg"
                  style={{
                    width: "220px",
                    borderRadius: "6px",
                    padding: "8px 0",
                  }}
                >
                  <div className="flex flex-col">
                    {currencies.map((currency) => (
                      <div
                        key={currency.code}
                        className="cursor-pointer transition-colors hover:bg-[#fdf7f4]"
                        style={{
                          width: "100%",
                          height: "40px",
                          padding: "8px 12px",
                          display: "flex",
                          alignItems: "center",
                        }}
                        onClick={() => {
                          setSelectedCurrency(currency.code);
                          setShowCurrencyPopup(false);
                        }}
                      >
                        <span
                          className={`text-sm font-medium ${
                            selectedCurrency === currency.code
                              ? "text-orange-500"
                              : "text-gray-600"
                          }`}
                        >
                          {currency.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <a href="/privacypolicy" className="hover:opacity-80">
              Privacy Policy
            </a>
            <div className="flex items-center space-x-1 hover:opacity-80">
              <Info className="size-4" />
              <Link href="/FAQs">
                <span>Need Help</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:h-24 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/">
            <div className="text-2xl font-bold sm:text-3xl">
              {/* <span className="text-[#E87A3F]">Souk</span>
              <span className="text-[#008080]">Loop</span> */}
              <img src="/images/logo.png" alt="SoukLoop" className="h-10" />
            </div>
          </Link>

          {/* Desktop Icons */}
          <div className="hidden items-center space-x-2 sm:flex">
            {/* ✅ CART BUTTON with count */}
            <Button
              variant="outline"
              className="relative h-11 rounded-lg bg-transparent px-4"
              onClick={openCart}
            >
              <ShoppingCart className="size-6" />
              <span className="ml-2 hidden md:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Button>
            <Link href="/editprofile?section=wishlist">
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-lg bg-transparent"
              >
                <Heart className="size-6" />
              </Button>
            </Link>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notificationRef}>
              <Button
                variant="outline"
                size="icon"
                className="relative size-11 rounded-lg bg-transparent"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="size-6" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Button>

              {showNotifications && (
                <div className="absolute right-0 z-[9999] mt-2 w-[380px] rounded-lg border border-gray-100 bg-white shadow-lg">
                  {/* Notifications Header */}
                  <div className="flex items-center justify-between border-b border-gray-100 p-4">
                    <h3 className="text-base font-semibold text-gray-900">
                      Notifications
                      {unreadCount > 0 && (
                        <span className="ml-2 text-sm font-normal text-gray-500">
                          ({unreadCount} unread)
                        </span>
                      )}
                    </h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllRead}
                        disabled={isMarkingRead}
                        className="text-sm font-medium text-[#E87A3F] hover:underline disabled:opacity-50"
                      >
                        {isMarkingRead ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          "Mark all read"
                        )}
                      </button>
                    )}
                  </div>

                  {/* Notifications List */}
                  <div className="max-h-[400px] overflow-y-auto">
                    {isLoadingNotifications && (
                      <div className="flex h-32 items-center justify-center">
                        <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
                      </div>
                    )}

                    {!isLoadingNotifications && notifications.length === 0 && (
                      <div className="p-8 text-center text-gray-500">
                        <Bell className="mx-auto mb-2 size-12 text-gray-300" />
                        <p className="text-sm">No notifications yet</p>
                      </div>
                    )}

                    {!isLoadingNotifications &&
                      getRecentNotifications(10).map((notification) => {
                        const isUnread = !notification.isRead;
                        const timeAgo = formatTimeAgo(notification.createdAt);

                        return (
                          <div
                            key={notification.id}
                            className={`border-b border-gray-50 p-4 hover:bg-gray-50 ${
                              isUnread ? "bg-blue-50" : ""
                            }`}
                          >
                            <div className="flex gap-3">
                              <div
                                className={`mt-1 flex size-10 shrink-0 items-center justify-center rounded-full ${
                                  notification.type === "ORDER_UPDATE"
                                    ? "bg-green-100"
                                    : notification.type === "MESSAGE"
                                    ? "bg-blue-100"
                                    : notification.type === "FOLLOW"
                                    ? "bg-purple-100"
                                    : "bg-gray-100"
                                }`}
                              >
                                {notification.type === "ORDER_UPDATE" && (
                                  <ShoppingCart className="size-5 text-green-600" />
                                )}
                                {notification.type === "MESSAGE" && (
                                  <ChevronRight className="size-5 text-blue-600" />
                                )}
                                {notification.type === "FOLLOW" && (
                                  <User className="size-5 text-purple-600" />
                                )}
                                {notification.type === "SYSTEM" && (
                                  <Bell className="size-5 text-gray-600" />
                                )}
                              </div>
                              <div className="flex-1 overflow-hidden">
                                <p
                                  className={`text-sm ${
                                    isUnread
                                      ? "font-semibold text-gray-900"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {notification.type.replace(/_/g, " ")}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                  <time datetime={notification.createdAt} suppressHydrationWarning>
                                    {timeAgo}
                                  </time>
                                </p>
                              </div>
                              {isUnread && (
                                <div className="mt-2 size-2 rounded-full bg-[#E87A3F]" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* View All Link */}
                  {notifications.length > 0 && (
                    <div className="border-t border-gray-100 p-3 text-center">
                      <Link
                        href="/notifications"
                        className="text-sm font-medium text-[#E87A3F] hover:underline"
                        onClick={() => setShowNotifications(false)}
                      >
                        View All Notifications
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User + Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-lg bg-transparent"
                onClick={() => setShowProfile(!showProfile)}
              >
                <User className="size-6" />
              </Button>
              {/* Modal Code (Conditional Rendering) */}
              {isCartOpen && (
                <div
                  className="absolute right-0 z-[9999] overflow-y-auto rounded-lg border shadow-xl
    mt-2 flex max-h-[80vh] bg-black/50 items-center justify-center"
                >
                  <div
                    ref={cartRef}
                    className="bg-white w-[356px] h-[473px] flex flex-col"
                    onClick={(e) => e.stopPropagation()} // ✅ prevent modal from closing when clicking inside
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6">
                      <h2 className="text-xl font-semibold text-gray-900">
                        Shopping Cart{" "}
                        <span className="text-gray-500">
                          ({cartItems.length.toString().padStart(2, "0")})
                        </span>
                      </h2>
                      <button
                        onClick={closeCart}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X size={24} />
                      </button>
                    </div>

                    {/* ✅ Cart Items */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      {cartItems.length === 0 ? (
                        <p className="text-gray-500 text-center">
                          Your cart is empty.
                        </p>
                      ) : (
                        cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start gap-4 relative"
                          >
                            {/* Product Image */}
                            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute -top-2 -left-2 w-6 h-6 flex items-center justify-center rounded-full bg-black text-white text-xs">
                                {item.quantity}
                              </div>
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 text-sm leading-relaxed mb-2">
                                {item.title}
                              </p>
                              <p className="text-orange-500 font-semibold text-lg">
                                ${item.price.toFixed(2)}
                              </p>
                            </div>

                            {/* ✅ Remove Button — works & keeps modal open */}
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation(); // prevents modal close
                                removeFromCart(item.id); // ✅ remove product from context
                              }}
                              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                            >
                              <X size={20} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* ✅ Subtotal */}
                    <div className="px-6 py-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-900">
                          Sub-Total:
                        </span>
                        <span className="text-lg font-semibold text-gray-900">
                          $
                          {cartItems
                            .reduce(
                              (sum, item) =>
                                sum + item.price * (item.quantity || 1),
                              0
                            )
                            .toFixed(2)}{" "}
                          USD
                        </span>
                      </div>
                    </div>

                    {/* ✅ Action Buttons */}
                    <div className="p-6 pt-0 flex gap-3">
                      <Link href="/cart">
                        <Button
                          variant="outline"
                          className="flex-1 h-[56px] text-orange-500 border-orange-500 hover:bg-orange-50 font-medium"
                          style={{ borderRadius: "12px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeCart();
                          }}
                        >
                          VIEW CART
                        </Button>
                      </Link>
                      <Link href="/checkout">
                        <Button
                          className="flex-1 h-[56px] bg-orange-500 hover:bg-orange-600 text-white font-medium"
                          style={{ borderRadius: "12px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeCart();
                          }}
                        >
                          CHECKOUT NOW
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {showProfile && (
                <div
                  className="absolute right-0 z-[9999] mt-2 flex max-h-[80vh] w-[250px] flex-col overflow-y-auto rounded-lg border border-gray-100 bg-white shadow-lg"
                  onClick={(e) => e.stopPropagation()} // ✅ Prevent outside click from closing immediately
                >
                  {/* Profile Section */}
                  <div className="shrink-0 border-b border-gray-100 p-2">
                    <div className="flex items-center gap-3">
                      <div className="relative size-12 overflow-hidden rounded-full">
                        <Image
                          src="/icons/user-avatar.png"
                          alt="User avatar"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-base font-medium text-gray-900">
                          User name
                        </h3>
                        <Link href="/userprofile">
                          <button>
                            <p className="text-sm text-gray-500">
                              View public profile
                            </p>
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="flex-1 py-1">
                    {menuItems.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href}
                        onClick={() => setShowProfile(false)} // ✅ Close dropdown on click
                        className="flex w-full items-center justify-between rounded-md px-4 py-3 transition-colors hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative size-4 shrink-0">
                            <Image
                              src={item.icon}
                              alt={item.label}
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[14px] font-normal text-gray-900">
                            {item.label}
                          </span>
                        </div>
                        <ChevronRight className="size-5 text-gray-400" />
                      </Link>
                    ))}
                  </div>

                  {/* Logout */}
                  <div className="shrink-0 border-t border-gray-100">
                    <div className="p-2" style={{ backgroundColor: "#fdf7f4" }}>
                      <button
                        className="flex w-full items-center gap-3 rounded-md px-4 py-3 transition-colors"
                        style={{ backgroundColor: "#E0622C0D" }}
                        onClick={() => {
                          setShowLogoutModal(true);
                          setShowProfile(false);
                        }}
                      >
                        <div className="relative size-5 shrink-0">
                          <Image
                            src="/icons/logout.png"
                            alt="Logout"
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span
                          className="text-base font-normal"
                          style={{ color: "#7A2E0E" }}
                        >
                          Logout
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {showLogoutModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                  <div
                    className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                    onClick={() => setShowLogoutModal(false)}
                  />
                  <div
                    className="relative flex w-[90%] flex-col items-center justify-center bg-white p-8 shadow-xl sm:w-[500px]"
                    style={{ height: "auto", borderRadius: "16px" }}
                  >
                    <button
                      onClick={() => setShowLogoutModal(false)}
                      className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                    >
                      <X className="size-4" />
                    </button>
                    <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-orange-100">
                      <div className="flex size-12 items-center justify-center rounded-full bg-orange-500">
                        <LogOut className="size-6 text-white" />
                      </div>
                    </div>
                    <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">
                      Are you sure you want to log out?
                    </h2>
                    <p className="mb-8 text-center text-gray-600">
                      {"You'll be signed out from your account."}
                    </p>
                    <div className="flex w-full flex-col gap-4 sm:flex-row">
                      <button
                        onClick={() => setShowLogoutModal(false)}
                        className="h-14 w-full bg-gray-100 font-medium text-orange-500 transition-colors hover:bg-gray-200 sm:w-[212px]"
                        style={{ borderRadius: "50px" }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          console.log("Logging out...");
                          setShowLogoutModal(false);
                        }}
                        className="h-14 w-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:w-[212px]"
                        style={{ borderRadius: "50px" }}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Button
              onClick={() => {
                setShowAuth(true); // ✅ Open popup
                setMobileMenuOpen(false); // Close mobile menu
              }}
              className="h-10 w-[100px] rounded-3xl bg-[#E87A3F] px-4 text-sm font-semibold text-white hover:bg-[#d96d34] sm:h-11 sm:w-[135px] sm:px-6 sm:text-base"
            >
              Sell
            </Button>
          </div>

          {/* Mobile Icons */}
          <div className="flex items-center space-x-2 sm:hidden">
            {/* ✅ CART BUTTON with count */}
            <Button
              variant="outline"
              className="relative h-11 rounded-lg bg-transparent px-4"
              onClick={openCart}
            >
              <ShoppingCart className="size-6" />
              <span className="ml-2 hidden md:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#E87A3F] text-xs text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-10 rounded-lg bg-transparent"
            >
              <Heart className="size-6" />
            </Button>
            {/* User + Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-lg bg-transparent"
                onClick={() => setShowProfile(!showProfile)}
              >
                <User className="size-6" />
              </Button>
              {/* ✅ CART MODAL */}
              {isCartOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
                  <div
                    ref={cartRef}
                    className="bg-white w-[356px] h-[473px] flex flex-col rounded-lg shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b">
                      <h2 className="text-xl font-semibold text-gray-900">
                        Shopping Cart{" "}
                        <span className="text-gray-500">
                          ({cartCount.toString().padStart(2, "0")})
                        </span>
                      </h2>
                      <button
                        onClick={closeCart}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X size={24} />
                      </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                      {cartItems.length === 0 ? (
                        <p className="text-gray-500 text-center">
                          Your cart is empty.
                        </p>
                      ) : (
                        cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start gap-4 relative"
                          >
                            <div className="w-20 h-20 rounded-lg overflow-hidden relative flex-shrink-0">
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={80}
                                height={80}
                                className="object-cover w-full h-full"
                              />
                              <div className="absolute -top-2 -left-2 w-6 h-6 flex items-center justify-center rounded-full bg-black text-white text-xs">
                                {item.quantity}
                              </div>
                            </div>

                            <div className="flex-1 min-w-0">
                              <p className="text-gray-900 text-sm mb-1 line-clamp-2">
                                {item.title}
                              </p>
                              <p className="text-orange-500 font-semibold">
                                ${item.price.toFixed(2)}
                              </p>
                            </div>

                            {/* ✅ Remove Button keeps modal open */}
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation(); // don’t close modal
                                removeFromCart(item.id); // ✅ removes product from CartContext
                              }}
                              className="text-gray-400 hover:text-gray-600 p-1 transition"
                            >
                              <X size={20} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Subtotal */}
                    <div className="px-6 py-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-medium text-gray-900">
                          Sub-Total:
                        </span>
                        <span className="text-lg font-semibold text-gray-900">
                          ${subtotal.toFixed(2)} USD
                        </span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="p-6 pt-0 flex gap-3">
                      <Link href="/cart">
                        <Button
                          variant="outline"
                          className="flex-1 h-[56px] text-orange-500 border-orange-500 hover:bg-orange-50 font-medium"
                          style={{ borderRadius: "12px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeCart();
                          }}
                        >
                          VIEW CART
                        </Button>
                      </Link>
                      <Link href="/checkout">
                        <Button
                          className="flex-1 h-[56px] bg-orange-500 hover:bg-orange-600 text-white font-medium"
                          style={{ borderRadius: "12px" }}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeCart();
                          }}
                        >
                          CHECKOUT NOW
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {showProfile && (
                <div className="absolute right-0 z-50 mt-2 flex max-h-[80vh] w-[250px] flex-col overflow-y-auto rounded-lg border border-gray-100 bg-white shadow-lg">
                  {/* Profile Section */}
                  <div className="shrink-0 border-b border-gray-100 p-2">
                    <div className="flex items-center gap-3">
                      <div className="relative size-12 overflow-hidden rounded-full">
                        <Image
                          src="/icons/user-avatar.png"
                          alt="User avatar"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-base font-medium text-gray-900">
                          User name
                        </h3>
                        <p className="text-sm text-gray-500">
                          View public profile
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="flex-1 py-1">
                    {menuItems.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href} // ✅ use href from menuItems
                        className="flex w-full items-center justify-between rounded-md px-4 py-3 transition-colors hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative size-4 shrink-0">
                            <Image
                              src={item.icon}
                              alt={item.label}
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[14px] font-normal text-gray-900">
                            {item.label}
                          </span>
                        </div>
                        <ChevronRight className="size-5 text-gray-400" />
                      </Link>
                    ))}
                  </div>
                  {/* Logout */}
                  <div className="shrink-0 border-t border-gray-100">
                    <div className="p-2" style={{ backgroundColor: "#fdf7f4" }}>
                      <button
                        className="flex w-full items-center gap-3 rounded-md px-4 py-3 transition-colors"
                        style={{ backgroundColor: "#E0622C0D" }}
                        onClick={() => {
                          setShowLogoutModal(true);
                          setShowProfile(false);
                        }}
                      >
                        <div className="relative size-5 shrink-0">
                          <Image
                            src="/icons/logout.png"
                            alt="Logout"
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span
                          className="text-base font-normal"
                          style={{ color: "#7A2E0E" }}
                        >
                          Logout
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {showLogoutModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                  <div
                    className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                    onClick={() => setShowLogoutModal(false)}
                  />
                  <div
                    className="relative flex w-[90%] flex-col items-center justify-center bg-white p-8 shadow-xl sm:w-[500px]"
                    style={{ height: "auto", borderRadius: "16px" }}
                  >
                    <button
                      onClick={() => setShowLogoutModal(false)}
                      className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                    >
                      <X className="size-4" />
                    </button>
                    <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-orange-100">
                      <div className="flex size-12 items-center justify-center rounded-full bg-orange-500">
                        <LogOut className="size-6 text-white" />
                      </div>
                    </div>
                    <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">
                      Are you sure you want to log out?
                    </h2>
                    <p className="mb-8 text-center text-gray-600">
                      {"You'll be signed out from your account."}
                    </p>
                    <div className="flex w-full flex-col gap-4 sm:flex-row">
                      <button
                        onClick={() => setShowLogoutModal(false)}
                        className="h-14 w-full bg-gray-100 font-medium text-orange-500 transition-colors hover:bg-gray-200 sm:w-[212px]"
                        style={{ borderRadius: "50px" }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          console.log("Logging out...");
                          setShowLogoutModal(false);
                        }}
                        className="h-14 w-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:w-[212px]"
                        style={{ borderRadius: "50px" }}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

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
      <div className="bg-white shadow-sm relative">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 sm:space-x-8 relative">
            {/* All Categories Button */}
            <div className="relative">
              <Button
                variant="outline"
                className="h-10 w-[160px] mr-4 sm:h-12 sm:w-full rounded-lg border-gray-300 bg-transparent px-4 flex items-center justify-center"
                onClick={() => setShowCategoriesDropdown((prev) => !prev)}
              >
                <Menu className="mr-2 size-6" />
                <span className="font-medium">All Categories</span>
                <ChevronDown className="ml-2 size-4" />
              </Button>

              {/* Dropdown (Desktop Hover + Mobile Click) */}
              <div
                className={`absolute left-0 top-full z-50 mt-2 w-full sm:w-[800px] bg-white shadow-xl border border-gray-200 rounded-lg p-6 transition-all duration-200
          ${
            showCategoriesDropdown ? "block" : "hidden"
          } sm:group-hover:flex sm:group-hover:absolute`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-h-[70vh] overflow-y-auto">
                  {/* Women */}
                  <div>
                    <h3
                      className="font-semibold text-gray-900 mb-3 cursor-pointer hover:text-[#E87A3F]"
                      onClick={() => {
                        handleCategoryClick("women");
                        setShowCategoriesDropdown(false);
                      }}
                    >
                      Women
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Dresses
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Tops
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Shoes
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Jewelry
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Accessories
                      </li>
                    </ul>
                  </div>

                  {/* Men */}
                  <div>
                    <h3
                      className="font-semibold text-gray-900 mb-3 cursor-pointer hover:text-[#E87A3F]"
                      onClick={() => {
                        handleCategoryClick("men");
                        setShowCategoriesDropdown(false);
                      }}
                    >
                      Men
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Shirts
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Trousers
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Shoes
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Watches
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Accessories
                      </li>
                    </ul>
                  </div>

                  {/* Kids */}
                  <div>
                    <h3
                      className="font-semibold text-gray-900 mb-3 cursor-pointer hover:text-[#E87A3F]"
                      onClick={() => {
                        handleCategoryClick("kids");
                        setShowCategoriesDropdown(false);
                      }}
                    >
                      Kids
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        T-Shirts
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Jeans
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Shoes
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Toys
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Accessories
                      </li>
                    </ul>
                  </div>

                  {/* Handbags */}
                  <div>
                    <h3
                      className="font-semibold text-gray-900 mb-3 cursor-pointer hover:text-[#E87A3F]"
                      onClick={() => {
                        handleCategoryClick("handbags");
                        setShowCategoriesDropdown(false);
                      }}
                    >
                      Handbags
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Tote Bags
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Crossbody Bags
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Clutches
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Backpacks
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Wallets
                      </li>
                    </ul>
                  </div>

                  {/* Occasional */}
                  <div>
                    <h3
                      className="font-semibold text-gray-900 mb-3 cursor-pointer hover:text-[#E87A3F]"
                      onClick={() => {
                        handleCategoryClick("occasional");
                        setShowCategoriesDropdown(false);
                      }}
                    >
                      Occasional
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Wedding
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Party Wear
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Casual
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Office
                      </li>
                      <li className="cursor-pointer hover:text-[#E87A3F]">
                        Formal
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Outer Categories (desktop only) */}
            <nav className="hidden sm:flex items-center space-x-8 text-base">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className={`pb-1 font-semibold transition-colors ${
                    activeCategory === cat
                      ? "border-b-2 border-[#E87A3F] text-[#E87A3F]"
                      : "hover:text-[#E87A3F]"
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </nav>
          </div>

          <Button
            variant="outline"
            className="h-10 w-[120px] sm:w-[160px] sm:h-12 rounded-full border-[#FEF3EC] bg-[#FEF3EC] px-5 sm:px-6 text-[13px] sm:text-base font-medium text-[#E87A3F] hover:bg-[#fde8d9]"
            onClick={() => setShowAuth(true)}
          >
            Log in / Sign up
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white shadow-md sm:hidden">
          <nav className="flex flex-col space-y-3 p-4 text-gray-700">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`pb-1 font-semibold transition-colors ${
                  activeCategory === cat
                    ? "border-b-2 border-[#E87A3F] text-[#E87A3F]"
                    : "hover:text-[#E87A3F]"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
            <hr className="my-2" />
            <a
              href="#"
              className="flex items-center space-x-2 hover:text-[#E87A3F]"
            >
              <ShoppingCart className="size-5" /> <span>Cart</span>
            </a>
            <a
              href="/editprofile?section=wishlist"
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
              onClick={() => {
                setShowAuth(true); // ✅ Open popup
                setMobileMenuOpen(false); // Close mobile menu
              }}
            >
              Log in / Sign up
            </Button>

            <Button
              onClick={() => {
                setShowAuth(true); // ✅ Open popup
                setMobileMenuOpen(false); // Close mobile menu
              }}
              className="h-11 rounded-3xl bg-[#E87A3F] px-6 text-base font-semibold text-white hover:bg-[#d96d34]"
            >
              Sell
            </Button>
          </nav>
        </div>
      )}

      {/* Auth Popup */}
      {showAuth && (
        <AuthPopup isOpen={showAuth} onClose={() => setShowAuth(false)} />
      )}
    </header>
  );
}
