"use client";

import { useState, useRef, useEffect } from "react";
import {
  useVendor,
  useVendorAnalytics,
  useVendorDashboard,
} from "@/src/hooks/useVendor";
import { useOrders } from "@/src/hooks/useOrders";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { SellerHeader } from "../seller/components/seller-header";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  XAxis,
  YAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  Legend,
} from "recharts";
import {
  LayoutDashboard,
  Package,
  Megaphone,
  List,
  ShoppingCart,
  BarChart3,
  Store,
  Wallet,
  Gift,
  MessageCircle,
  Bell,
  HelpCircle,
  User,
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  X,
  Check,
  LogOut,
  Menu,
} from "lucide-react";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [currentView, setCurrentView] = useState("dashboard");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showUpgradePlanModal, setShowUpgradePlanModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("weekly");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("Active");
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [productVideo, setProductVideo] = useState<File | null>(null);

  const handleCancel = () => {
    setTitle("");
    setStartDate("");
    setEndDate("");
    setShowStatusModal(false);
  };

  const handleConfirm = () => {
    console.log({ title, startDate, endDate });
    setShowStatusModal(false);
  };

  //for notification and profile dropdown

  //for create offer modal
  const [discountTitle, setDiscountTitle] = useState("");
  const [discountValue, setDiscountValue] = useState("");
  const [eligibleProduct, setEligibleProduct] = useState("");

  //for create coupon
  // ✅ Coupon form state
  const [form, setForm] = useState({
    title: "",
    value: "",
    startDate: "",
    endDate: "",
    products: "",
    limit: "",
  });

  const [shapeByDateFilter, setShapeByDateFilter] = useState("All");
  const [completedDateFilter, setCompletedDateFilter] = useState("All");
  const [shippingFilter, setShippingFilter] = useState("All");
  const [completedStatusFilter, setCompletedStatusFilter] = useState("All");
  //for edit product model
  const [showEditProductModal, setShowEditProductModal] = useState(false);
  const [price, setPrice] = useState("$0.00");
  const [size, setSize] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [isValid, setIsValid] = useState(false);

  const product = {
    images: [
      "/images/product1.png",
      "/images/product2.png",
      null,
      null,
      null,
      null,
      null,
      null,
    ],
  };
  const [productImages, setProductImages] = useState(
    product?.images && product.images.length > 0
      ? [...product.images, ...Array(8 - product.images.length).fill(null)]
      : Array(8).fill(null)
  );

  const [showMessages, setShowMessages] = useState(false); // for mobile toggle
  const [selectedChat, setSelectedChat] = useState(null); // track selected chat

  //for create offer model
  const [showCreateOfferModal, setShowCreateOfferModal] = useState(false);
  const [discountType, setDiscountType] = useState("percentage");
  const [applyToAllProducts, setApplyToAllProducts] = useState(false);

  //for report user model
  const [showReportUserModal, setShowReportUserModal] = useState(false);
  const [reportForm, setReportForm] = useState({
    name: "",
    email: "",
    category: "",
    description: "",
  });
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  //for payment option model
  const [showPaymentOptionModal, setShowPaymentOptionModal] = useState(false);
  const [showPaymentOptionModalWithdraw, setShowPaymentOptionModalWithdraw] =
    useState(false);
  const [selectedMethod, setSelectedMethod] = useState("mastercard");
  const [isPrimary, setIsPrimary] = useState(true);
  const [formData, setFormData] = useState({
    nameOnCard: "",
    cardNumber: "",
    expireDate: "",
    cvc: "",
  });

  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showVerificationModalWithdraw, setShowVerificationModalWithdraw] =
    useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [countdown, setCountdown] = useState(59);

  // Handlers
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCodeChange = (index: number, value: string) => {
    if (/^[0-9]?$/.test(value)) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);

      // ✅ Auto move to next input
      if (value && index < 5) {
        const nextInput =
          document.querySelectorAll<HTMLInputElement>("input[type='text']")[
            index + 1
          ];
        nextInput?.focus();
      }

      // ✅ Move back if deleted
      if (!value && index > 0) {
        const prevInput =
          document.querySelectorAll<HTMLInputElement>("input[type='text']")[
            index - 1
          ];
        prevInput?.focus();
      }
    }
  };

  // Countdown effect
  useEffect(() => {
    if (showVerificationModal && countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [showVerificationModal, countdown]);

  const handleConfirmPayment = () => {
    setShowVerificationModal(true);
  };

  const handleVerificationConfirm = () => {
    setShowVerificationModal(false);
    setShowSuccessModal(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    setShowPaymentOptionModal(false);
  };

  const paymentMethods = [
    { id: "mastercard", name: "Master Card", icon: "/icons/card.png" },
    { id: "applepay", name: "Apple Pay", icon: "/icons/visa.png" },
    { id: "wallet", name: "Wallet", icon: "/icons/wallet.png" },
    { id: "bank", name: "Bank Account", icon: "/icons/bank.png" },
  ];

  //for upload photo in add product page
  const [photos, setPhotos] = useState<(string | null)[]>(Array(7).fill(null)); // 🖼️ 7 slots
  const [video, setVideo] = useState<string | null>(null);

  const photoInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  // 🖼️ Handle photo selection
  const handlePhotoChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) => {
          const updated = [...prev];
          updated[index] = reader.result as string;
          return updated;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoUploadClick = (index: number) => {
    photoInputRefs.current[index]?.click();
  };

  // 🎥 Handle video upload
  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      setVideo(videoURL);
    }
  };

  const handleVideoUploadClick = () => {
    videoInputRef.current?.click();
  };

  // ✅ Validation check
  useEffect(() => {
    const hasPhoto = photos.some((p) => p !== null);
    const allValid =
      hasPhoto &&
      price.trim() &&
      description.trim() &&
      category.trim() &&
      condition.trim() &&
      size.trim();
    setIsValid(!!allValid);
  }, [photos, price, description, category, condition, size]);

  //for withdrawal pop-ups
  const [withdrawalModal, setWithdrawalModal] = useState<
    null | "confirm" | "success" | "failed"
  >(null);

  //for create new coupon model
  const [showCreateCouponModal, setShowCreateCouponModal] = useState(false);
  const [couponDiscountType, setCouponDiscountType] = useState("percentage");
  const [couponApplyToAllProducts, setCouponApplyToAllProducts] =
    useState(false);

  //for view insights model
  const [showInsightsModal, setShowInsightsModal] = useState(false);

  //for promotions dropdown menu
  const [showPromoMenu, setShowPromoMenu] = useState<number | null>(null);

  //for contact form model
  const [showContactFormModal, setShowContactFormModal] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
    acceptTerms: false,
  });

  //for setup store model
  const [showSetupStoreModal, setShowSetupStoreModal] = useState(false);

  //for live chat model
  const [showLiveChatModal, setShowLiveChatModal] = useState(false);

  //for orders page dropdown menu
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; // `?.` to safely access files
    if (file) {
      console.log("Selected file:", file.name);
    }
  };
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  //for shipping setting model
  const [showShippingModal, setShowShippingModal] = useState(false);
  const [showDeliveryService, setShowDeliveryService] = useState(false);
  const [activeTab, setActiveTab] = useState("USPS");
  const [selectedService, setSelectedService] = useState("ground-advantage");
  const [signatureConfirmation, setSignatureConfirmation] = useState(true);
  const [packageValue, setPackageValue] = useState("");
  const [saveAsPreset, setSaveAsPreset] = useState(false);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // for labels and comment dropdown
  // Search term for filtering contacts
  const [searchTerm, setSearchTerm] = useState("");

  // Dropdown open state (stores contact.id)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  // Labels per contact { id: "Good"/"Bad"/"Normal" }
  const [labels, setLabels] = useState<{ [key: number]: string }>({});

  // Comments per contact { id: "string note" }
  const [comments, setComments] = useState<{ [key: number]: string }>({});

  // Comment modal state
  const [commentTarget, setCommentTarget] = useState<number | null>(null);
  const [commentInput, setCommentInput] = useState("");

  // Backend data hooks
  const {
    vendorProfile,
    myProducts,
    myOrders,
    isLoadingProfile,
    isLoadingProducts,
    isLoadingOrders,
    isAnyLoading,
    isSeller,
  } = useVendor();

  const { data: allOrders, isLoading: isLoadingAllOrders } = useOrders();

  const {
    getTotalProducts,
    getActiveProducts,
    getTotalOrders,
    getPendingOrders,
    getFulfilledOrders,
    getTotalRevenue,
    getAverageOrderValue,
    getRecentOrders,
  } = useVendorAnalytics();

  // Combined loading state
  const isLoading = isAnyLoading || isLoadingAllOrders;

  const chartData = [
    { name: "5k", value: 20 },
    { name: "10k", value: 25 },
    { name: "15k", value: 30 },
    { name: "20k", value: 45 },
    { name: "25k", value: 50 },
    { name: "30k", value: 35 },
    { name: "35k", value: 55 },
    { name: "40k", value: 100 },
    { name: "45k", value: 50 },
    { name: "50k", value: 55 },
    { name: "55k", value: 45 },
    { name: "60k", value: 40 },
  ];

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: Package, label: "Post New Product" },
    { icon: Megaphone, label: "Promotions" },
    { icon: List, label: "Manage Listings" },
    { icon: ShoppingCart, label: "Orders" },
    { icon: BarChart3, label: "Analytics & Stats" },
    { icon: Store, label: "Manage My Shop" },
    { icon: Wallet, label: "Withdraw Earnings" },
    { icon: Gift, label: "Coupons & Offers" },
    { icon: MessageCircle, label: "Customer Chats" },
    { icon: Bell, label: "Notifications" },
    { icon: HelpCircle, label: "Help Line" },
  ];

  // Dynamic metrics based on backend data
  const metrics = [
    {
      title: "Total Products",
      value: isLoading ? "..." : getTotalProducts().toString(),
      change: `${getActiveProducts()} active`,
      changeType: "up" as const,
      icon: "/images/user-icon.png",
      bgColor: "bg-purple-50",
    },
    {
      title: "Total Orders",
      value: isLoading ? "..." : getTotalOrders().toString(),
      change: `${getPendingOrders()} pending`,
      changeType: "up" as const,
      icon: "/images/crown-icon.png",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Total Revenue",
      value: isLoading
        ? "..."
        : `$${(getTotalRevenue() / 100).toLocaleString()}`,
      change: `${getFulfilledOrders()} fulfilled`,
      changeType: "up" as const,
      icon: "/images/chart-icon.png",
      bgColor: "bg-green-50",
    },
    {
      title: "Average Order",
      value: isLoading
        ? "..."
        : `$${(getAverageOrderValue() / 100).toFixed(2)}`,
      change: `${getPendingOrders()} pending`,
      changeType: "up" as const,
      icon: "/images/clock-icon.png",
      bgColor: "bg-orange-50",
    },
  ];

  // Dynamic orders based on backend data
  const orders = isLoading
    ? []
    : (getRecentOrders(10) || []).map((order: any) => ({
        id: order.id,
        product: order.items?.[0]?.title || "Product",
        location: "N/A", // TODO: Add shipping address
        date: (
          <time datetime={order.createdAt} suppressHydrationWarning>
            {new Date(order.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </time>
        ),
        amount: `$${(order.totalCents / 100).toLocaleString()}`,
        status:
          order.status === "PENDING"
            ? "Pending"
            : order.status === "PAID"
            ? "Paid"
            : order.status === "FULFILLED"
            ? "Fulfilled"
            : order.status === "CANCELED"
            ? "Returned"
            : "Unknown",
        image: "/images/product-placeholder.png",
      }));

  const photoSlots = [
    { label: "Add a photo", key: "main" },
    { label: "Cover photo", key: "cover" },
    { label: "Front photo", key: "front" },
    { label: "Back photo", key: "back" },
    { label: "Side photo", key: "side" },
    { label: "Label photo", key: "label" },
    { label: "Detail photo", key: "detail" },
  ];

  // ✅ Dummy Orders
  const dummyOrders = [
    {
      id: 1,
      title: "Premium Leather Bag",
      quantity: 2,
      size: "Small kid clothing size",
      orderedOn: "Jul 30,2025",
      shipping: "Purchased",
      status: "In transit",
      dateCategory: "Today",
      address: "California",
    },
    {
      id: 2,
      title: "Casual Shoes",
      quantity: 1,
      size: "Men size 9",
      orderedOn: "Jul 28,2025",
      shipping: "Refunded",
      status: "Delivered",
      dateCategory: "Last Week",
      address: "New York",
    },
    {
      id: 3,
      title: "Women Handbag",
      quantity: 3,
      size: "Standard",
      orderedOn: "Jul 27,2025",
      shipping: "Purchased",
      status: "Cancelled",
      dateCategory: "Overdue",
      address: "Texas",
    },
    {
      id: 4,
      title: "Laptop Sleeve",
      quantity: 1,
      size: "15 inch",
      orderedOn: "Jul 30,2025",
      shipping: "Purchased",
      status: "Pre-transit",
      dateCategory: "Today",
      address: "California",
    },
    {
      id: 5,
      title: "Sports Watch",
      quantity: 1,
      size: "Universal",
      orderedOn: "Jul 25,2025",
      shipping: "Purchased",
      status: "Delivered",
      dateCategory: "Overdue",
      address: "Florida",
    },
    {
      id: 6,
      title: "Travel Backpack",
      quantity: 2,
      size: "Standard",
      orderedOn: "Jul 22,2025",
      shipping: "Purchased",
      status: "In transit",
      dateCategory: "Within a week",
      address: "Chicago",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [shippingDate, setShippingDate] = useState("");
  const [packageType, setPackageType] = useState("");
  const [weightLb, setWeightLb] = useState("");
  const [weightOz, setWeightOz] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [note, setNote] = useState("");

  // ✅ Filter Logic
  const filteredOrders = dummyOrders.filter((order) => {
    const shapeMatch =
      shapeByDateFilter === "All" || order.dateCategory === shapeByDateFilter;

    const completedDateMatch =
      completedDateFilter === "All" ||
      (completedDateFilter === "Last 3 days" &&
        ["Today", "Tomorrow"].includes(order.dateCategory)) ||
      (completedDateFilter === "Last 30 days" &&
        ["Today", "Tomorrow", "Within a week"].includes(order.dateCategory)) ||
      (completedDateFilter === "Last 60 days" && order.dateCategory !== "All");

    const shippingMatch =
      shippingFilter === "All" || order.shipping === shippingFilter;

    const statusMatch =
      completedStatusFilter === "All" || order.status === completedStatusFilter;

    return shapeMatch && completedDateMatch && shippingMatch && statusMatch;
  });

  // ✅ Pagination logic happens after filtering
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  //post new product
  const PostNewProduct = () => (
    <main className="mx-auto w-full flex-1 lg:h-[1700px] lg:w-[1180px] bg-[#f9f9f9]">
      <div className="h-full px-4 py-8 sm:px-6 lg:px-8 lg:py-8">
        <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
          Add a new product
        </h1>
        <p className="mb-8 text-sm text-gray-600 sm:text-base">
          Share clear info about your product to help it sell faster.
        </p>

        {/* Upload Photos */}
        <div className="mb-4">
          <h2 className="mb-2 text-base font-semibold text-gray-900 sm:text-lg">
            Upload Photos
          </h2>
          <p className="mb-6 text-sm text-gray-600">
            Add JPEG or PNG format photos
          </p>

          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo, index) => (
              <div
                key={index}
                onClick={() => handlePhotoUploadClick(index)}
                className="relative flex h-[160px] w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-4 hover:border-gray-300"
              >
                {photo ? (
                  <img
                    src={photo}
                    alt={`Uploaded ${index + 1}`}
                    className="h-full w-full rounded-md object-cover"
                  />
                ) : (
                  <>
                    <img
                      src="/images/photo-upload-icon.png"
                      alt="Upload"
                      className="mb-2 size-8"
                    />
                    <span className="text-center text-sm text-gray-600">
                      Upload Photo {index + 1}
                    </span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={(el) => (photoInputRefs.current[index] = el)}
                  onChange={(e) => handlePhotoChange(index, e)}
                  className="hidden"
                />
              </div>
            ))}

            {/* Video Section */}
            <div className="flex flex-col h-[160px] w-full rounded-lg border border-gray-200 hover:border-gray-300 bg-white p-2 text-center">
              <h2 className="mb-1 text-center text-base font-semibold text-gray-900 sm:text-sm">
                Upload Video
              </h2>
              <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-2">
                {video ? (
                  <video
                    src={video}
                    controls
                    className="h-[100px] w-full rounded-md object-cover"
                  />
                ) : (
                  <>
                    <p className="mb-2 text-orange-500 sm:text-xs">
                      Drag & drop or click to upload
                    </p>
                    <input
                      type="file"
                      accept="video/*"
                      ref={videoInputRef}
                      onChange={handleVideoChange}
                      className="hidden"
                    />
                    <Button
                      className="h-[30px] w-[74px] rounded-[20px] bg-orange-500 text-white hover:bg-orange-600"
                      onClick={handleVideoUploadClick}
                    >
                      Upload
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Price */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Price
          </label>
          <Input
            placeholder="$0.00"
            className="h-[56px] w-full rounded-xl lg:w-[1104px]"
          />
        </div>

        {/* Description */}
        <div className="mb-8">
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Description
          </label>
          <Textarea
            placeholder="Enter product description..."
            className="h-[176px] w-full resize-none rounded-xl lg:w-[1104px]"
          />
        </div>

        {/* Category */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Category
          </label>
          <Select>
            <SelectTrigger className="h-[56px] w-full rounded-xl lg:w-[1104px]">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="clothing">Clothing</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Condition */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Condition
          </label>
          <Select>
            <SelectTrigger className="h-[56px] w-full rounded-xl lg:w-[1104px]">
              <SelectValue placeholder="Select condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="like-new">Like New</SelectItem>
              <SelectItem value="good">Good</SelectItem>
              <SelectItem value="fair">Fair</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Size */}
        <div className="mb-12">
          <label className="mb-2 block text-sm font-medium text-gray-900">
            Size
          </label>
          <Select>
            <SelectTrigger className="h-[56px] w-full rounded-xl lg:w-[1104px]">
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="xs">XS</SelectItem>
              <SelectItem value="s">S</SelectItem>
              <SelectItem value="m">M</SelectItem>
              <SelectItem value="l">L</SelectItem>
              <SelectItem value="xl">XL</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Add Product Button */}
        <div className="flex justify-between max-w-[1104px] text-xs font-semibold text-gray-600 sm:text-sm">
          {/* Left text section */}
          <div className="space-y-2">
            <p>
              • Upload a packing video to earn{" "}
              <span className="font-medium text-orange-500">50 points</span> and
              build customer trust
            </p>
            <p>
              • For more information, please review our{" "}
              <span className="cursor-pointer text-orange-500 hover:underline">
                Terms & Conditions
              </span>{" "}
              and{" "}
              <span className="cursor-pointer text-orange-500 hover:underline">
                Privacy Policy
              </span>
            </p>
          </div>

          {/* Right button section */}
          <div className="mb-12">
            <Button
              onClick={() => setShowPaymentOptionModal(true)}
              className="h-[48px] w-full rounded-[50px] bg-orange-500 text-sm font-medium text-white hover:bg-orange-600 sm:h-[56px] sm:w-[192px] sm:text-base"
            >
              Add Product
            </Button>
          </div>
        </div>
      </div>
    </main>
  );

  //withdraw earning
  const WithdrawEarnings = () => {
    return (
      <div className="flex-1 bg-[#f9f9f9]">
        <div className="p-4 sm:p-6 lg:p-8">
          <h1 className="mb-8 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Withdraw Earnings
          </h1>

          {/* Current Balance */}
          <div className="mb-8">
            <h2 className="mb-2 text-base font-medium text-gray-900 sm:text-lg">
              Current Balance
            </h2>
            <div className="text-3xl font-bold text-gray-900 sm:text-4xl">
              $1,234.56
            </div>
          </div>

          {/* Withdrawal Amount */}
          <div className="mb-8 rounded-lg bg-[#f9f9f9] py-6 pr-0 sm:pr-6">
            <h2 className="mb-4 text-base font-medium text-gray-900 sm:text-lg">
              Withdrawal Amount
            </h2>
            <input
              type="text"
              placeholder="$0.00"
              className="h-[48px] w-full rounded-lg border border-gray-300 bg-white px-4 text-base focus:outline-none focus:ring-2 focus:ring-orange-500 sm:h-[56px] sm:w-[448px] sm:text-lg"
            />
          </div>

          {/* Linked Payment Method */}
          <div className="mb-8">
            <h2 className="mb-4 text-base font-medium text-gray-900 sm:text-lg">
              Linked Payment Method
            </h2>
            <div className="mb-4 flex items-center gap-3 sm:gap-4">
              <img
                src="/images/bank-icon.png"
                alt="Bank"
                className="size-7 sm:size-8"
              />
              <div>
                <div className="font-medium text-gray-900">
                  Account ending in 1234
                </div>
                <div className="text-sm text-gray-600">Bank of America</div>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button className="text-sm text-gray-600 hover:text-gray-800 sm:text-base">
                Add Payment Method
              </button>
              <Button
                onClick={() => setShowPaymentOptionModalWithdraw(true)}
                className="rounded-full"
                size="sm"
              >
                Edit
              </Button>
            </div>
          </div>

          {/* Transaction Summary */}
          <div className="mb-8">
            <h2 className="mb-4 text-base font-medium text-gray-900 sm:text-lg">
              Transaction Summary
            </h2>
          </div>
          <div className="mb-8">
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
              {/* Header Row */}
              <div className="hidden grid-cols-3 gap-4 border-b border-gray-200 bg-gray-50 px-6 py-4 sm:grid">
                <div className="font-medium text-gray-900">Date</div>
                <div className="font-medium text-gray-900">Amount</div>
                <div className="font-medium text-gray-900">Status</div>
              </div>
              {/* Mobile friendly rows */}
              <div className="divide-y divide-gray-200">
                {[
                  {
                    date: "07/20/2025",
                    amount: "$500.00",
                    status: "Completed",
                  },
                  {
                    date: "06/15/2025",
                    amount: "$300.00",
                    status: "Completed",
                  },
                  {
                    date: "05/10/2025",
                    amount: "$200.00",
                    status: "Completed",
                  },
                ].map((tx, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:gap-4 sm:px-6"
                  >
                    <div className="text-sm text-gray-600 sm:text-base">
                      {tx.date}
                    </div>
                    <div className="text-sm text-gray-900 sm:text-base">
                      {tx.amount}
                    </div>
                    <div>
                      <span
                        className="flex items-center justify-center text-xs font-medium text-white sm:text-sm"
                        style={{
                          width: "120px",
                          height: "28px",
                          backgroundColor: "#00b69b",
                          borderRadius: "14px",
                        }}
                      >
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info Text */}
          <div className="mb-8 text-xs text-black sm:text-sm">
            Withdrawals typically process within 1-3 business days. There is a
            minimum withdrawal amount of $10.00.
          </div>

          {/* Withdraw Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setWithdrawalModal("confirm")}
              className="flex items-center justify-center bg-orange-500 text-sm font-medium text-white hover:bg-orange-600 sm:text-base"
              style={{ width: "120px", height: "48px", borderRadius: "16px" }}
            >
              Withdraw
            </button>
          </div>
        </div>
      </div>
    );
  };

  //coupons & offers
  const CouponsOffers = () => {
    return (
      <main
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        style={{ backgroundColor: "#f9f9f9", minHeight: "calc(1343px - 73px)" }}
      >
        <div className="mb-8 mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Discount Coupons & Offers
          </h1>
          <button
            type="button"
            onClick={() => setShowCreateCouponModal(true)}
            className="flex w-[200px] items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-600 sm:w-auto sm:px-6 sm:text-base"
          >
            Create New Coupon
          </button>
        </div>

        <div className="mb-8">
          <h2 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
            Overview
          </h2>
          <div className="grid w-[300px] grid-cols-1 gap-4 sm:w-full sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6">
              <h3 className="mb-2 text-sm font-medium text-gray-600">
                Active Offers
              </h3>
              <p className="text-2xl font-bold text-gray-900 sm:text-3xl">12</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6">
              <h3 className="mb-2 text-sm font-medium text-gray-600">
                Upcoming Offers
              </h3>
              <p className="text-2xl font-bold text-gray-900 sm:text-3xl">3</p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4 sm:p-6">
              <h3 className="mb-2 text-sm font-medium text-gray-600">
                Expired Offers
              </h3>
              <p className="text-2xl font-bold text-gray-900 sm:text-3xl">25</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
            Coupons
          </h2>

          {/* Search */}
          <div className="mb-6 w-[300px] sm:w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search coupons by name"
                className="h-10 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 sm:h-12 sm:text-base"
              />
            </div>
          </div>

          <div className="w-[300px] overflow-hidden overflow-x-auto rounded-lg border border-gray-200 bg-white sm:w-full">
            <table className="w-full min-w-[800px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Coupon Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Discount Type & Value
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Validity Dates
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Usage Count
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white text-sm sm:text-base">
                {/* Example Row */}
                <tr>
                  <td className="whitespace-nowrap p-4 font-medium text-gray-900 sm:px-6">
                    Summer Sale
                  </td>
                  <td className="whitespace-nowrap p-4 text-gray-500 sm:px-6">
                    Percentage off - 20%
                  </td>
                  <td className="whitespace-nowrap p-4 text-gray-500 sm:px-6">
                    Jul 1 - Jul 31, 2025
                  </td>
                  <td className="whitespace-nowrap p-4 sm:px-6">
                    <span
                      className="inline-flex items-center justify-center text-xs font-medium text-white"
                      style={{
                        backgroundColor: "#00b69b",
                        width: "100px",
                        height: "26px",
                        borderRadius: "13px",
                      }}
                    >
                      Active
                    </span>
                  </td>
                  <td className="whitespace-nowrap p-4 text-gray-500 sm:px-6">
                    150
                  </td>
                  <td className="whitespace-nowrap p-4 sm:px-6">
                    <div
                      className="flex items-center justify-center gap-6 rounded-lg"
                      style={{
                        width: "96px",
                        height: "32px",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <button
                        onClick={() => setShowCreateCouponModal(true)}
                        className="hover:opacity-70"
                      >
                        <img
                          src="/images/edit-coupon-icon.png"
                          alt="Edit"
                          className="size-4"
                        />
                      </button>
                      <button className="hover:opacity-70">
                        <img
                          src="/images/delete-coupon-icon.png"
                          alt="Delete"
                          className="size-4"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    Back to School
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Fixed amount - $10
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Aug 15 - Sep 15, 2025
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className="inline-flex items-center justify-center text-xs font-medium text-white"
                      style={{
                        backgroundColor: "#ffa500",
                        width: "120px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      Upcoming
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    0
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div
                      className="flex items-center justify-center gap-[30px] rounded-lg"
                      style={{
                        width: "96px",
                        height: "32px",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <button
                        onClick={() => setShowCreateCouponModal(true)}
                        className="hover:opacity-70"
                      >
                        <img
                          src="/images/edit-coupon-icon.png"
                          alt="Edit"
                          className="size-4"
                        />
                      </button>
                      <button className="hover:opacity-70">
                        <img
                          src="/images/delete-coupon-icon.png"
                          alt="Delete"
                          className="size-4"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    Holiday Special
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Free shipping
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Dec 1 - Dec 31, 2024
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className="inline-flex items-center justify-center text-xs font-medium text-white"
                      style={{
                        backgroundColor: "#ff4444",
                        width: "120px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      Expired
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    200
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div
                      className="flex items-center justify-center gap-[30px] rounded-lg"
                      style={{
                        width: "96px",
                        height: "32px",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <button
                        onClick={() => setShowCreateCouponModal(true)}
                        className="hover:opacity-70"
                      >
                        <img
                          src="/images/edit-coupon-icon.png"
                          alt="Edit"
                          className="size-4"
                        />
                      </button>
                      <button className="hover:opacity-70">
                        <img
                          src="/images/delete-coupon-icon.png"
                          alt="Delete"
                          className="size-4"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    New Customer Discount
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Percentage off - 15%
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Jan 1 - Dec 31, 2025
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className="inline-flex items-center justify-center text-xs font-medium text-white"
                      style={{
                        backgroundColor: "#00b69b",
                        width: "120px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      Active
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    50
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div
                      className="flex items-center justify-center gap-[30px] rounded-lg"
                      style={{
                        width: "96px",
                        height: "32px",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <button
                        onClick={() => setShowCreateCouponModal(true)}
                        className="hover:opacity-70"
                      >
                        <img
                          src="/images/edit-coupon-icon.png"
                          alt="Edit"
                          className="size-4"
                        />
                      </button>
                      <button className="hover:opacity-70">
                        <img
                          src="/images/delete-coupon-icon.png"
                          alt="Delete"
                          className="size-4"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    Clearance Event
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Fixed amount - $5
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    Oct 1 - Oct 31, 2024
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className="inline-flex items-center justify-center text-xs font-medium text-white"
                      style={{
                        backgroundColor: "#ffa500",
                        width: "120px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      Upcoming
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    75
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div
                      className="flex items-center justify-center gap-[30px] rounded-lg"
                      style={{
                        width: "96px",
                        height: "32px",
                        backgroundColor: "#f9f9f9",
                      }}
                    >
                      <button
                        onClick={() => setShowCreateCouponModal(true)}
                        className="hover:opacity-70"
                      >
                        <img
                          src="/images/edit-coupon-icon.png"
                          alt="Edit"
                          className="size-4"
                        />
                      </button>
                      <button className="hover:opacity-70">
                        <img
                          src="/images/delete-coupon-icon.png"
                          alt="Delete"
                          className="size-4"
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    );
  };

  //customer chats
  const CustomerChats = () => {
    const [selectedChat, setSelectedChat] = useState("Buyer_Name_Here");
    const [showMessages, setShowMessages] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const contacts = [
      {
        id: 1,
        name: "Florencio Dorrance",
        role: "Market Development Manager",
        avatar: "/professional-man.png",
        online: true,
      },
      {
        id: 2,
        name: "Benny Spanbauer",
        role: "Area Sales Manager",
        avatar: "/professional-woman-diverse.png",
        online: false,
      },
      {
        id: 3,
        name: "Jamel Eusebia",
        role: "Administrator",
        avatar: "/professional-person.png",
        online: true,
      },
      {
        id: 4,
        name: "Lavern Laboy",
        role: "Account Executive",
        avatar: "/professional-woman-diverse.png",
        online: false,
      },
      {
        id: 5,
        name: "Alfonzo Schuessler",
        role: "Proposal Writer",
        avatar: "/professional-man.png",
        online: true,
      },
      {
        id: 6,
        name: "Daryl Nehls",
        role: "Nursing Assistant",
        avatar: "/professional-person.png",
        online: false,
      },
    ];

    // ✅ Filter contacts
    const filteredContacts = contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="flex h-auto w-full flex-col bg-white lg:h-[1026px] lg:w-[1180px] lg:flex-row">
        {/* Contacts Sidebar */}
        <div className="lg:relative">
          {/* Mobile Floating Message Icon */}
          <div className="fixed bottom-4 left-4 z-50 lg:hidden">
            <button
              onClick={() => setShowMessages(true)}
              className="flex size-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg hover:bg-orange-600"
            >
              {/* Message Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.77 9.77 0 01-4-.8L3 20l1.8-3.6A7.94 7.94 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Overlay */}
          {showMessages && (
            <div
              className="fixed inset-0 z-40 bg-black bg-opacity-40 lg:hidden"
              onClick={() => setShowMessages(false)}
            ></div>
          )}

          {/* Sidebar Panel */}
          <div
            className={`fixed inset-y-0 left-0 z-50 w-80 border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out
          lg:static lg:h-[1026px] lg:w-[423px] lg:translate-x-0 
          ${showMessages ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Mobile Close Header */}
            <div className="flex items-center justify-between border-b p-4 lg:hidden">
              <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
              <button
                onClick={() => setShowMessages(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* Sidebar Header (desktop always visible) */}
            <div className="border-b border-gray-200 p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
                  Messages
                </h2>
                <button className="flex size-8 items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 sm:size-10">
                  +
                </button>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search name"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 sm:px-4"
                />
              </div>
            </div>

            {/* Sidebar Body */}
            <div className="flex-1 overflow-y-auto">
              {filteredContacts.length > 0 ? (
                filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className={`relative flex cursor-pointer items-center justify-between gap-3 p-3 hover:bg-gray-50 sm:p-4 ${
                      selectedChat === contact.name ? "bg-blue-50" : ""
                    }`}
                  >
                    {/* Profile + Info */}
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="relative">
                        <img
                          src={contact.avatar || "/placeholder.svg"}
                          alt={contact.name}
                          className="size-10 rounded-full object-cover sm:size-12"
                        />
                        {contact.online && (
                          <div className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-green-500"></div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-medium text-gray-900">
                          {contact.name}
                        </h3>
                        <p className="truncate text-xs text-gray-500 sm:text-sm">
                          {contact.role}
                        </p>

                        {/* ✅ Label */}
                        {labels[contact.id] && (
                          <span
                            className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                              labels[contact.id] === "Bad"
                                ? "bg-red-100 text-red-700"
                                : labels[contact.id] === "Good"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {labels[contact.id]} Customer
                          </span>
                        )}

                        {/* ✅ Comment */}
                        {comments[contact.id] && (
                          <span className="group relative ml-1 inline-block cursor-pointer rounded bg-blue-50 px-2 py-0.5 text-[10px] text-blue-600">
                            Comment
                            <span className="absolute left-1/2 top-full z-30 mt-2 hidden w-max max-w-[200px] -translate-x-1/2 rounded-md bg-gray-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
                              {comments[contact.id]}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* ✅ Dropdown Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // ✅ prevents parent click
                        setDropdownOpen(
                          dropdownOpen === contact.id.toString()
                            ? null
                            : contact.id.toString()
                        );
                      }}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 12h.01M12 12h.01M18 12h.01"
                        />
                      </svg>
                    </button>

                    {/* ✅ Dropdown Menu */}
                    {dropdownOpen === contact.id.toString() && (
                      <div className="absolute right-4 top-12 z-20 w-48 rounded-lg border bg-white shadow-lg">
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
                          onClick={() => {
                            setLabels({ ...labels, [contact.id]: "Bad" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Bad (Red)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-green-600 hover:bg-gray-50"
                          onClick={() => {
                            setLabels({ ...labels, [contact.id]: "Good" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Good (Green)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-gray-50"
                          onClick={() => {
                            setLabels({ ...labels, [contact.id]: "Normal" });
                            setDropdownOpen(null);
                          }}
                        >
                          Mark as Normal (Yellow)
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
                          onClick={() => {
                            const updated = { ...labels };
                            delete updated[contact.id];
                            setLabels(updated);
                            setDropdownOpen(null);
                          }}
                        >
                          Clear Label
                        </button>
                        <button
                          className="block w-full px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-50"
                          onClick={() => {
                            setCommentTarget(contact.id);
                            setCommentInput(comments[contact.id] || "");
                            setDropdownOpen(null);
                          }}
                        >
                          Add/Edit Comment
                        </button>
                        {comments[contact.id] && (
                          <button
                            className="block w-full px-4 py-2 text-left text-sm text-gray-600 hover:bg-gray-50"
                            onClick={() => {
                              const updated = { ...comments };
                              delete updated[contact.id];
                              setComments(updated);
                              setDropdownOpen(null);
                            }}
                          >
                            Clear Comment
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="p-4 text-sm text-gray-500">No results found</p>
              )}
            </div>
          </div>
        </div>
        {commentTarget !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="w-[90%] max-w-[400px] rounded-lg bg-white p-6 shadow-lg">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Add Comment
              </h2>
              <Input
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value.slice(0, 100))}
                placeholder="Type your comment (max 100 characters)"
                className="mb-4 w-full rounded-lg border-gray-300"
              />
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setCommentTarget(null);
                    setCommentInput("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                  onClick={() => {
                    if (commentInput.trim()) {
                      setComments({
                        ...comments,
                        [commentTarget]: commentInput,
                      });
                    }
                    setCommentTarget(null);
                    setCommentInput("");
                  }}
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Chat Area */}
        <div className="flex h-[600px] w-full flex-col border-t lg:h-[1026px] lg:w-[776px] lg:border-t-0">
          {/* Chat Header */}
          <div className="flex flex-col gap-4 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/user-avatar-chat.png"
                alt="Buyer"
                className="size-8 rounded-full object-cover sm:size-10"
              />
              <div>
                <h3 className="font-medium text-gray-900">{selectedChat}</h3>
                <div className="flex items-center gap-1">
                  <div className="size-2 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-500 sm:text-sm">
                    Online
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button
                onClick={() => setShowCreateOfferModal(true)}
                className="flex items-center justify-center gap-2 border border-orange-500 bg-white px-3 text-sm text-orange-500 hover:bg-orange-50 sm:px-4"
                style={{ height: "40px", borderRadius: "50px" }}
              >
                <img
                  src="/images/settings-icon.png"
                  alt="Settings"
                  className="size-4"
                />
                Create Offer
              </button>
              <button
                onClick={() => setShowReportUserModal(true)}
                className="flex items-center justify-center gap-2 border border-gray-200 bg-gray-100 px-3 text-sm text-gray-700 hover:bg-gray-200 sm:px-4"
                style={{ height: "40px", borderRadius: "50px" }}
              >
                <img
                  src="/images/report-icon.png"
                  alt="Report"
                  className="size-4"
                />
                Report User
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
            {/* Agent message */}
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl bg-orange-500 px-4 py-3 text-white sm:max-w-md">
                <p className="text-sm">How are you?</p>
              </div>
              <img
                src="/images/agent-avatar-chat.png"
                alt="Agent"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
            </div>

            {/* User messages */}
            <div className="flex items-start gap-3">
              <img
                src="/images/user-avatar-chat.png"
                alt="User"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
              <div className="max-w-[75%] rounded-2xl bg-gray-100 px-4 py-3 sm:max-w-md">
                <p className="text-sm text-gray-900">
                  just ideas for next time
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <img
                src="/images/user-avatar-chat.png"
                alt="User"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
              <div className="max-w-[75%] rounded-2xl bg-gray-100 px-4 py-3 sm:max-w-md">
                <p className="text-sm text-gray-900">
                  I'll be there in 2 mins ⏰
                </p>
              </div>
            </div>

            {/* Agent replies */}
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl bg-orange-500 px-4 py-3 text-white sm:max-w-md">
                <p className="text-sm">woohoooo</p>
              </div>
              <img
                src="/images/agent-avatar-chat.png"
                alt="Agent"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
            </div>

            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl bg-orange-500 px-4 py-3 text-white sm:max-w-md">
                <p className="text-sm">Haha oh man</p>
              </div>
              <img
                src="/images/agent-avatar-chat.png"
                alt="Agent"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
            </div>

            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[75%] rounded-2xl bg-orange-500 px-4 py-3 text-white sm:max-w-md">
                <p className="text-sm">Haha that's terrifying 😱</p>
              </div>
              <img
                src="/images/agent-avatar-chat.png"
                alt="Agent"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
            </div>

            {/* User multiple messages */}
            <div className="flex items-start gap-3">
              <img
                src="/images/user-avatar-chat.png"
                alt="User"
                className="size-8 shrink-0 rounded-full sm:size-10"
              />
              <div className="space-y-2">
                <div className="max-w-[75%] rounded-2xl bg-gray-100 px-4 py-3 sm:max-w-md">
                  <p className="text-sm text-gray-900">aww</p>
                </div>
                <div className="max-w-[75%] rounded-2xl bg-gray-100 px-4 py-3 sm:max-w-md">
                  <p className="text-sm text-gray-900">omg, this is amazing</p>
                </div>
                <div className="max-w-[75%] rounded-2xl bg-gray-100 px-4 py-3 sm:max-w-md">
                  <p className="text-sm text-gray-900">woohoooo 🔥</p>
                </div>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-200 p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <button className="shrink-0">
                <img
                  src="/images/paperclip-icon.png"
                  alt="Attach"
                  className="size-5"
                />
              </button>
              <input
                type="text"
                placeholder="Type a message"
                className="flex-1 rounded-full border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 sm:px-4 sm:text-base"
              />
              <button className="shrink-0">
                <img
                  src="/images/send-icon.png"
                  alt="Send"
                  className="size-5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  //promotions
  const Promotions = () => {
    // Dynamic products based on backend data
    const products = isLoading
      ? []
      : (myProducts || []).map((product: any) => ({
          id: product.id,
          image: "/images/product-1.png", // TODO: Get actual product image
          name: product.title,
          description: product.description || "No description available",
          price: `$${(product.priceCents / 100).toFixed(2)}`,
          stock: product.stock,
          isActive: product.isActive,
        }));

    return (
      <main
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        style={{ height: "calc(1343px - 73px)" }}
      >
        {/* Products Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group overflow-hidden hover:bg-orange-500 rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              {/* Product Image */}
              <div className="relative p-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-48 w-full rounded-lg object-cover sm:h-56"
                />

                {/* Top Right Icons */}
                <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-6 sm:top-6">
                  {/* Edit Button */}
                  <button
                    onClick={() => setShowEditProductModal(true)}
                    className="flex items-center justify-center bg-white shadow-sm hover:opacity-75"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "83.33px",
                    }}
                  >
                    <img
                      src="/images/edit-promo-icon.png"
                      alt="Edit"
                      className="size-4"
                    />
                  </button>

                  {/* Dot Menu */}
                  <div className="relative">
                    <button
                      onClick={() =>
                        setShowPromoMenu(showPromoMenu === index ? null : index)
                      }
                      className="group rounded-full p-2 hover:bg-orange-500"
                    >
                      <img
                        src="/icons/dot-menu.png"
                        alt="Menu"
                        className="size-5 group-hover:filter group-hover:brightness-0 group-hover:invert"
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {showPromoMenu === index && (
                      <div className="absolute right-0 z-50 mt-2 w-40 rounded-lg border border-gray-200 bg-white shadow-lg sm:w-52">
                        <button
                          onClick={() => {
                            console.log("Mark as Sold clicked");
                            setShowPromoMenu(null);
                          }}
                          className="w-full rounded-t-lg px-4 py-2 text-left text-sm font-medium text-orange-600 hover:bg-gray-50 sm:text-base"
                        >
                          Mark as Sold
                        </button>

                        <button
                          onClick={() => {
                            console.log("Delete Product clicked");
                            setShowPromoMenu(null);
                          }}
                          className="w-full px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 sm:text-base"
                        >
                          Delete Product
                        </button>

                        <button
                          onClick={() => {
                            console.log("Deactivate Product clicked");
                            setShowPromoMenu(null);
                          }}
                          className="w-full rounded-b-lg px-4 py-2 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 sm:text-base"
                        >
                          Deactivate Product
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4">
                <p className="mb-2 text-xs group-hover:text-white text-gray-500 sm:text-sm">
                  4 days ago
                </p>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg group-hover:text-white font-bold text-gray-900 sm:text-xl">
                      $199.99
                    </span>
                    <span className="text-xs group-hover:text-white text-gray-500 line-through sm:text-sm">
                      $299.99
                    </span>
                  </div>
                  <img
                    src="/images/heart-icon.png"
                    alt="Favorite"
                    className="size-5 sm:size-6"
                  />
                </div>
                <h3 className="mb-2 text-base group-hover:text-white font-semibold text-gray-900 sm:text-lg">
                  {product.name}
                </h3>
                <p className="mb-4 group-hover:text-white text-sm text-gray-600">
                  {product.description}
                </p>

                <div className="flex flex-row gap-3">
                  <button
                    onClick={() => setShowInsightsModal(true)}
                    className="rounded-full bg-gray-100 px-3 py-2 text-sm text-orange-600 sm:px-4 sm:text-base"
                  >
                    View Insights
                  </button>

                  <button
                    className="bg-orange-500 group-hover:bg-orange-700 text-[15px] font-medium text-white hover:bg-orange-600 sm:text-base"
                    onClick={() => {
                      setShowUpgradeModal(false);
                      setShowUpgradePlanModal(true);
                    }}
                    style={{
                      width: "50%",
                      maxWidth: "162px",
                      height: "44px",
                      borderRadius: "8px",
                    }}
                  >
                    Feature Ad
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  };

  //manage listing
  const ManageListings = () => (
    <main
      className="flex-1 p-8 bg-gray-50"
      style={{ height: "calc(1343px - 73px)" }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Manage Listings
        </h1>
      </div>

      {/* Table Container */}

      <div className="w-[280px] overflow-x-auto rounded-lg border border-gray-200 bg-white sm:w-full">
        <table className="w-full text-sm">
          {/* Table Header */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                Image
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                Product Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                Price
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                Action
              </th>
            </tr>
          </thead>

          {/* Table Rows */}
          <tbody className="divide-y divide-gray-200 bg-white">
            {[
              { price: "$690.00" },
              { price: "$190.00" },
              { price: "$640.00" },
              { price: "$400.00" },
              { price: "$420.00" },
              { price: "$190.00" },
              { price: "$640.00" },
            ].map((item, index) => (
              <tr key={index}>
                {/* Image */}
                <td className="whitespace-nowrap p-4 sm:px-6">
                  <img
                    src="/images/featured-product.png"
                    alt="Premium Leather Bag"
                    className="size-16 rounded-lg object-cover"
                  />
                </td>

                {/* Product Name */}
                <td className="whitespace-nowrap p-4 text-gray-900 sm:px-6">
                  Premium Leather Bag
                </td>

                {/* Category */}
                <td className="whitespace-nowrap p-4 text-gray-600 sm:px-6">
                  Handbags
                </td>

                {/* Price */}
                <td className="whitespace-nowrap p-4 font-medium text-gray-900 sm:px-6">
                  {item.price}
                </td>

                {/* Action */}
                <td className="whitespace-nowrap p-4 sm:px-6">
                  <div
                    className="flex items-center justify-center gap-2 rounded bg-gray-100"
                    style={{ width: "96px", height: "32px" }}
                  >
                    <button
                      onClick={() => setShowEditProductModal(true)}
                      className="rounded p-1 hover:bg-gray-200"
                    >
                      <img
                        src="/images/edit-icon.png"
                        alt="Edit"
                        className="size-4"
                      />
                    </button>
                    <button className="rounded p-1 hover:bg-gray-200">
                      <img
                        src="/images/delete-icon.png"
                        alt="Delete"
                        className="size-4"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4 sm:px-6">
          <p className="text-sm text-gray-600">Showing 1-09 of 78</p>
        </div>
      </div>
    </main>
  );

  //orders
  const Orders = ({
    setCurrentView,
  }: {
    setCurrentView: (view: string) => void;
  }) => (
    <div
      className="flex-1 bg-gray-50"
      style={{ height: "calc(1343px - 73px)" }}
    >
      {/* Welcome */}
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Welcome Seller_name
        </h2>
      </div>

      <div
        className="flex flex-col md:flex-row"
        style={{ height: "calc(100% - 100px)" }}
      >
        {/* Sidebar Filters */}
        <div className="md:relative">
          {/* Mobile Toggle Button */}
          <div className="p-4 md:hidden">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-gray-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              Filters
            </button>
          </div>

          {/* Mobile Overlay */}
          {showFilters && (
            <div
              className="fixed inset-0 z-40 bg-black bg-opacity-40 md:hidden"
              onClick={() => setShowFilters(false)}
            ></div>
          )}

          {/* Sidebar Panel */}
          <div
            className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-200 bg-white transition-transform duration-300 ease-in-out
    md:static md:h-[1226px] md:w-[242px] md:translate-x-0 
    ${showFilters ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Mobile Close */}
            <div className="flex items-center justify-between border-b p-4 md:hidden">
              <h3 className="text-base font-semibold text-gray-900">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* Filters */}
            <div className="h-full overflow-y-auto p-4 sm:p-6">
              <h3 className="mb-4 hidden text-base font-semibold text-gray-900 sm:text-lg md:block">
                Filters
              </h3>
              <p className="mb-6 text-sm text-gray-600">
                Showing {filteredOrders.length} of {dummyOrders.length}
              </p>

              {/* Shape by date */}
              <div className="mb-6 border-b border-gray-200 pb-6">
                <h4 className="mb-4 text-sm font-medium text-gray-900">
                  Shape by date
                </h4>
                <div className="space-y-3">
                  {[
                    "All",
                    "Overdue",
                    "Today",
                    "Tomorrow",
                    "Within a week",
                    "No estimate",
                  ].map((label, idx) => {
                    const count =
                      label === "All"
                        ? dummyOrders.length
                        : dummyOrders.filter((o) => o.dateCategory === label)
                            .length;
                    return (
                      <label
                        key={idx}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <div
                          className={`flex size-4 items-center justify-center rounded-full border-2 ${
                            shapeByDateFilter === label
                              ? "border-orange-500"
                              : "border-gray-300"
                          }`}
                          onClick={() => setShapeByDateFilter(label)}
                        >
                          {shapeByDateFilter === label && (
                            <div className="size-2 rounded-full bg-orange-500"></div>
                          )}
                        </div>
                        <span
                          className="text-sm text-gray-700"
                          onClick={() => setShapeByDateFilter(label)}
                        >
                          {label} ({count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Completed Date */}
              <div className="mb-6 border-b border-gray-200 pb-6">
                <h4 className="mb-4 text-sm font-medium text-gray-900">
                  Completed Date
                </h4>
                <div className="space-y-3">
                  {["All", "Last 3 days", "Last 30 days", "Last 60 days"].map(
                    (label, idx) => {
                      let count = 0;
                      if (label === "All") count = dummyOrders.length;
                      if (label === "Last 3 days")
                        count = dummyOrders.filter((o) =>
                          ["Today", "Tomorrow"].includes(o.dateCategory)
                        ).length;
                      if (label === "Last 30 days")
                        count = dummyOrders.filter((o) =>
                          ["Today", "Tomorrow", "Within a week"].includes(
                            o.dateCategory
                          )
                        ).length;
                      if (label === "Last 60 days") count = dummyOrders.length; // simulate all recent
                      return (
                        <label
                          key={idx}
                          className="flex cursor-pointer items-center gap-3"
                        >
                          <div
                            className={`flex size-4 items-center justify-center rounded-full border-2 ${
                              completedDateFilter === label
                                ? "border-orange-500"
                                : "border-gray-300"
                            }`}
                            onClick={() => setCompletedDateFilter(label)}
                          >
                            {completedDateFilter === label && (
                              <div className="size-2 rounded-full bg-orange-500"></div>
                            )}
                          </div>
                          <span
                            className="text-sm text-gray-700"
                            onClick={() => setCompletedDateFilter(label)}
                          >
                            {label} ({count})
                          </span>
                        </label>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Shipping */}
              <div className="mb-6 border-b border-gray-200 pb-6">
                <h4 className="mb-4 text-sm font-medium text-gray-900">
                  Shipping
                </h4>
                <div className="space-y-3">
                  {["All", "Refunded", "Purchased"].map((label, idx) => {
                    const count =
                      label === "All"
                        ? dummyOrders.length
                        : dummyOrders.filter((o) => o.shipping === label)
                            .length;
                    return (
                      <label
                        key={idx}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <div
                          className={`flex size-4 items-center justify-center rounded-full border-2 ${
                            shippingFilter === label
                              ? "border-orange-500"
                              : "border-gray-300"
                          }`}
                          onClick={() => setShippingFilter(label)}
                        >
                          {shippingFilter === label && (
                            <div className="size-2 rounded-full bg-orange-500"></div>
                          )}
                        </div>
                        <span
                          className="text-sm text-gray-700"
                          onClick={() => setShippingFilter(label)}
                        >
                          {label} ({count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Completed Status */}
              <div>
                <h4 className="mb-4 text-sm font-medium text-gray-900">
                  Completed Status
                </h4>
                <div className="space-y-3">
                  {[
                    "All",
                    "Pre-transit",
                    "In transit",
                    "Delivered",
                    "Cancelled",
                  ].map((label, idx) => {
                    const count =
                      label === "All"
                        ? dummyOrders.length
                        : dummyOrders.filter((o) => o.status === label).length;
                    return (
                      <label
                        key={idx}
                        className="flex cursor-pointer items-center gap-3"
                      >
                        <div
                          className={`flex size-4 items-center justify-center rounded-full border-2 ${
                            completedStatusFilter === label
                              ? "border-orange-500"
                              : "border-gray-300"
                          }`}
                          onClick={() => setCompletedStatusFilter(label)}
                        >
                          {completedStatusFilter === label && (
                            <div className="size-2 rounded-full bg-orange-500"></div>
                          )}
                        </div>
                        <span
                          className="text-sm text-gray-700"
                          onClick={() => setCompletedStatusFilter(label)}
                        >
                          {label} ({count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full flex-1 p-4 sm:p-6 lg:w-[860px] lg:p-8">
          {/* Tabs */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-row gap-4 border-b border-gray-200 sm:gap-6">
              <button className="border-b-2 border-orange-500 pb-2 text-[12px] font-medium text-orange-500 sm:pb-3 sm:text-sm">
                New Orders ({filteredOrders.length})
              </button>
            </div>
          </div>

          {/* Orders List */}
          <div className="space-y-8">
            {currentOrders.length > 0 ? (
              currentOrders.map((order) => (
                <div
                  key={order.id}
                  className="mb-4 h-auto w-full rounded-lg border border-gray-200 bg-white md:h-[148px]"
                >
                  <div className="flex flex-col items-start gap-4 p-4 sm:p-6 md:flex-row">
                    {/* Product Info */}
                    <div className="flex w-full items-start gap-4 md:w-[238px]">
                      <img
                        src="/images/featured-product.png"
                        alt={order.title}
                        className="size-16 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="mb-1 truncate font-semibold text-gray-900">
                          {order.title}
                        </h4>
                        <p className="mb-1 text-sm text-gray-600">
                          Quantity: {order.quantity}
                        </p>
                        <p className="text-sm text-gray-600">
                          Size: {order.size}
                        </p>
                      </div>
                    </div>

                    {/* Shipping Info */}
                    <div className="w-full md:w-[135px]">
                      <p className="text-sm font-medium text-gray-900">
                        {order.dateCategory}
                      </p>
                      <p className="text-sm text-gray-600">
                        Ordered {order.orderedOn}
                      </p>
                      <p className="text-sm text-gray-600">
                        Standard Shipping [$0.00]
                      </p>
                    </div>

                    {/* Ship To */}
                    <div className="w-full md:w-[141px]">
                      <p className="text-sm font-medium text-gray-900">
                        Ship to
                      </p>
                      <p className="text-sm text-gray-600">buyer_name</p>
                      <p className="text-sm text-gray-600">{order.address}</p>
                    </div>

                    {/* Actions */}
                    <div className="relative ml-auto flex flex-row items-center md:flex-col">
                      <button
                        onClick={() => setShowShippingModal(true)}
                        className="rounded-full p-2 hover:bg-gray-100"
                      >
                        <img
                          src="/images/shipping-icon2.png"
                          alt="Shipping"
                          className="h-7 w-10"
                        />
                      </button>

                      <button
                        onClick={() => setCurrentView("customerChats")}
                        className="rounded-full p-2 hover:bg-gray-100 transition"
                      >
                        <img
                          src="/images/message-icon.png"
                          alt="Message"
                          className="size-5"
                        />
                      </button>

                      <button
                        onClick={() =>
                          setOpenMenu(openMenu === order.id ? null : order.id)
                        }
                        className="rounded-full p-2 hover:bg-gray-100"
                      >
                        <img
                          src="/images/three-dots-icon.png"
                          alt="More options"
                          className="h-4 w-6"
                        />
                      </button>

                      {openMenu === order.id && (
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-10 z-50 mt-2 w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
                        >
                          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
                            <span className="text-sm font-medium text-gray-900">
                              Print
                            </span>
                          </button>
                          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
                            <span className="text-sm font-medium text-gray-900">
                              Mark as Gift
                            </span>
                          </button>
                          <div className="my-2 border-t"></div>
                          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
                            <span className="text-sm font-medium text-gray-900">
                              Cancel Order
                            </span>
                          </button>
                          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100">
                            <span className="text-sm font-medium text-gray-900">
                              Refund Money
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-gray-500">
                No orders found for selected filters
              </p>
            )}
          </div>

          {/* ✅ Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 pb-8 sm:mt-12 sm:flex-row">
              {/* Previous */}
              <Button
                variant="ghost"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="flex items-center text-gray-400 disabled:opacity-50"
              >
                <ChevronLeft className="mr-1 size-4" /> Previous
              </Button>

              {/* Page Numbers */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i + 1}
                    size="sm"
                    onClick={() => setCurrentPage(i + 1)}
                    className={
                      currentPage === i + 1
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "text-white hover:text-gray-100"
                    }
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>

              {/* Next */}
              <Button
                variant="ghost"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="flex items-center text-gray-600 hover:text-gray-900 disabled:opacity-50"
              >
                Next <ChevronRight className="ml-1 size-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  //analytics & stats
  const AnalyticsStats = () => {
    const revenueData = [
      { name: "5k", Sales: 25, Profit: 35 },
      { name: "10k", Sales: 30, Profit: 45 },
      { name: "15k", Sales: 28, Profit: 50 },
      { name: "20k", Sales: 35, Profit: 42 },
      { name: "25k", Sales: 55, Profit: 48 },
      { name: "30k", Sales: 45, Profit: 52 },
      { name: "35k", Sales: 40, Profit: 58 },
      { name: "40k", Sales: 85, Profit: 75 },
      { name: "45k", Sales: 50, Profit: 65 },
      { name: "50k", Sales: 65, Profit: 70 },
      { name: "55k", Sales: 60, Profit: 85 },
      { name: "60k", Sales: 55, Profit: 90 },
    ];

    return (
      <main
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 bg-gray-50"
        style={{ height: "calc(1343px - 73px)" }}
      >
        {/* Welcome */}
        <div className="mb-6 sm:mb-8">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">
            Welcome Seller_name
          </h2>
        </div>

        {/* Revenue Section */}
        <div className="mb-6 sm:mb-8">
          <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:mb-6 sm:flex-row sm:items-center sm:gap-0">
            <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
              Revenue
            </h3>
            <Button
              variant="outline"
              className="border-gray-200 bg-white text-sm"
            >
              October <ChevronDown className="ml-1 size-4" />
            </Button>
          </div>

          <div className="h-[300px] w-full rounded-lg bg-white shadow-sm sm:h-[400px] lg:h-[478px]">
            <div className="h-full p-1 sm:p-6 lg:p-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={revenueData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#9CA3AF" }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#9CA3AF" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Profit"
                    stroke="none"
                    fill="#bfdbfe"
                    fillOpacity={0.5}
                  />
                  <Area
                    type="monotone"
                    dataKey="Sales"
                    stroke="none"
                    fill="#ea580c"
                    fillOpacity={0.9}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    wrapperStyle={{ paddingTop: "10px" }}
                    formatter={(value) => (
                      <span style={{ color: "#6B7280", fontSize: "14px" }}>
                        {value}
                      </span>
                    )}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Customers Section */}
          <div className="h-[320px] rounded-lg bg-white p-6 shadow-sm sm:h-[365px]">
            <h3 className="mb-6 text-base font-semibold text-gray-900 sm:text-lg">
              Customers
            </h3>
            <div className="flex flex-col items-center">
              {/* Donut Chart */}
              <div className="relative mb-6 size-32 sm:mb-8 sm:size-40">
                <svg viewBox="0 0 160 160" className="size-full">
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="#fed7aa"
                    strokeWidth="20"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="20"
                    strokeDasharray="25 350"
                    strokeDashoffset="0"
                    transform="rotate(-90 80 80)"
                  />
                </svg>
              </div>

              {/* Stats */}
              <div className="flex w-full items-center justify-between">
                <div className="flex-1 text-center">
                  <div className="mb-1 text-xl font-bold text-gray-900 sm:text-2xl">
                    34,249
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600 sm:text-sm">
                    <div className="size-3 rounded-full bg-orange-200"></div>
                    <span>New Customers</span>
                  </div>
                </div>
                <div className="flex-1 text-center">
                  <div className="mb-1 text-xl font-bold text-gray-900 sm:text-2xl">
                    1420
                  </div>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-600 sm:text-sm">
                    <div className="size-3 rounded-full bg-orange-600"></div>
                    <span>Repeated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Product */}
          <div className="h-[320px] rounded-lg bg-white p-6 shadow-sm sm:h-[365px]">
            <h3 className="mb-6 text-base font-semibold text-gray-900 sm:text-lg">
              Featured Product
            </h3>
            <div className="relative flex h-full items-center justify-center">
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 p-2 hover:bg-gray-100"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <div className="mb-10 flex flex-col items-center text-center">
                <div className="mb-4 h-[150px] w-[120px] overflow-hidden rounded-lg bg-gray-100 sm:h-[200px] sm:w-[167px]">
                  <img
                    src="/images/featured-product.png"
                    alt="Premium Leather Bag"
                    className="size-full object-cover"
                  />
                </div>
                <h4 className="mb-2 font-medium text-gray-900">
                  Premium Leather Bag
                </h4>
                <p className="text-base font-semibold text-orange-500 sm:text-lg">
                  $89.00
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 p-2 hover:bg-gray-100"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          {/* Sales Analytics */}
          <div className="h-[320px] rounded-lg bg-white p-6 shadow-sm sm:h-[365px]">
            <h3 className="mb-6 text-base font-semibold text-gray-900 sm:text-lg">
              Sales Analytics
            </h3>
            <div className="relative h-48 w-full sm:h-64">
              {/* Y-axis */}
              <div className="absolute left-0 top-0 flex h-full flex-col justify-between py-2 text-[10px] text-gray-400 sm:py-4 sm:text-xs">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              <div className="relative ml-6 h-full sm:ml-8">
                <svg viewBox="0 0 280 200" className="size-full">
                  <path
                    d="M0,160 L56,120 L112,100 L168,140 L224,80 L280,20"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0,180 L56,140 L112,120 L168,160 L224,100 L280,40"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="280" cy="20" r="4" fill="#3b82f6" />
                  <circle cx="280" cy="40" r="4" fill="#14b8a6" />
                </svg>
              </div>
              <div className="ml-6 mt-2 flex justify-between text-[10px] text-gray-400 sm:ml-8 sm:text-xs">
                <span>2015</span>
                <span>2016</span>
                <span>2017</span>
                <span>2018</span>
                <span>2019</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  };

  //manage my shop
  const ManageMyShop = () => {
    return (
      <div
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 bg-[#f9f9f9]"
        style={{ height: "calc(1343px - 73px)" }}
      >
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
            Manage My Shop
          </h1>
          <p className="text-sm text-gray-600 sm:text-base">
            Update your shop details to attract more customers.
          </p>
        </div>

        {/* Banner Section */}
        <div className="relative mb-8">
          <img
            src="/images/shop-banner.png"
            alt="Shop Banner"
            className="h-40 w-full rounded-lg object-cover sm:h-56 lg:h-64"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 sm:left-8">
            <div className="relative -ml-4 mt-[100px] sm:-ml-8 sm:mt-[150px] lg:mt-[170px]">
              <img
                src="/images/profile-avatar.png"
                alt="Profile"
                className="size-16 rounded-full object-cover sm:size-20 lg:size-24"
              />
            </div>
          </div>
        </div>

        {/* Shop Details */}
        <div className="mb-8">
          <h2 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
            Shop Details
          </h2>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Shop Name
            </label>
            <input
              type="text"
              placeholder={vendorProfile?.storeName || "Enter your shop name"}
              defaultValue={vendorProfile?.storeName || ""}
              className="w-full border border-gray-300 bg-white px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "56px", borderRadius: "12px" }}
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              placeholder="Describe your shop and what makes it special..."
              defaultValue=""
              className="w-full resize-none border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "100px", borderRadius: "12px" }}
            />
          </div>
        </div>
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            State
          </label>
          <select
            className="border-gray-200 bg-white text-md w-[50%] border border-gray-300 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
            style={{ height: "56px", borderRadius: "12px" }}
          >
            <option value="Alabama">Alabama</option>
            <option value="Alaska">Alaska</option>
            <option value="Arizona">Arizona</option>
            <option value="Arkansas">Arkansas</option>
            <option value="California">California</option>
            <option value="Colorado">Colorado</option>
            <option value="Connecticut">Connecticut</option>
            <option value="Delaware">Delaware</option>
            <option value="Florida">Florida</option>
            <option value="Georgia">Georgia</option>
            <option value="Hawaii">Hawaii</option>
            <option value="Idaho">Idaho</option>
            <option value="Illinois">Illinois</option>
            <option value="Indiana">Indiana</option>
            <option value="Iowa">Iowa</option>
            <option value="Kansas">Kansas</option>
            <option value="Kentucky">Kentucky</option>
            <option value="Louisiana">Louisiana</option>
            <option value="Maine">Maine</option>
            <option value="Maryland">Maryland</option>
            <option value="Massachusetts">Massachusetts</option>
            <option value="Michigan">Michigan</option>
            <option value="Minnesota">Minnesota</option>
            <option value="Mississippi">Mississippi</option>
            <option value="Missouri">Missouri</option>
            <option value="Montana">Montana</option>
            <option value="Nebraska">Nebraska</option>
            <option value="Nevada">Nevada</option>
            <option value="New Hampshire">New Hampshire</option>
            <option value="New Jersey">New Jersey</option>
            <option value="New Mexico">New Mexico</option>
            <option value="New York">New York</option>
            <option value="North Carolina">North Carolina</option>
            <option value="North Dakota">North Dakota</option>
            <option value="Ohio">Ohio</option>
            <option value="Oklahoma">Oklahoma</option>
            <option value="Oregon">Oregon</option>
            <option value="Pennsylvania">Pennsylvania</option>
            <option value="Rhode Island">Rhode Island</option>
            <option value="South Carolina">South Carolina</option>
            <option value="South Dakota">South Dakota</option>
            <option value="Tennessee">Tennessee</option>
            <option value="Texas">Texas</option>
            <option value="Utah">Utah</option>
            <option value="Vermont">Vermont</option>
            <option value="Virginia">Virginia</option>
            <option value="Washington">Washington</option>
            <option value="West Virginia">West Virginia</option>
            <option value="Wisconsin">Wisconsin</option>
            <option value="Wyoming">Wyoming</option>
            <option value="District of Columbia">District of Columbia</option>
            <option value="American Samoa">American Samoa</option>
            <option value="Guam">Guam</option>
            <option value="Northern Mariana Islands">
              Northern Mariana Islands
            </option>
            <option value="Puerto Rico">Puerto Rico</option>
            <option value="United States Minor Outlying Islands">
              United States Minor Outlying Islands
            </option>
            <option value="Virgin Islands, U.S.">Virgin Islands, U.S.</option>
          </select>
        </div>
        {/* Shop Location */}
        {/* <div className="mb-8">
          <h2 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
            Shop Location
          </h2>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              type="text"
              placeholder="123 Commerce Ave, Suite 204, Austin, USA"
              className="w-full border border-gray-300 bg-white px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "56px", borderRadius: "12px" }}
            />
          </div>

          <div className="flex justify-end">
            <button
              className="w-full bg-gray-100 font-medium text-gray-700 hover:bg-gray-200 sm:w-[203px]"
              style={{ height: "48px", borderRadius: "50px" }}
            >
              Use My Location
            </button>
          </div>
        </div> */}

        {/* Social Media & Website */}
        {/* <div className="mb-8">
          <h2 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
            Social Media & Website (Optional)
          </h2>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Website
            </label>
            <input
              type="text"
              placeholder="Paste your website link"
              className="w-full border border-gray-300 bg-white px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "56px", borderRadius: "12px" }}
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Social Media Link
            </label>
            <input
              type="text"
              placeholder="Paste your social media link"
              className="w-full border border-gray-300 bg-white px-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "56px", borderRadius: "12px" }}
            />
          </div>
        </div> */}

        {/* Action Buttons */}
        <div className="flex flex-col justify-end gap-3 sm:flex-row sm:gap-4">
          <button
            className="w-full bg-gray-100 font-medium text-gray-700 hover:bg-gray-200 sm:w-[173px]"
            style={{ height: "56px", borderRadius: "50px" }}
          >
            Cancel
          </button>
          <button
            className="w-full bg-orange-500 font-medium text-white hover:bg-orange-600 sm:w-[173px]"
            style={{ height: "56px", borderRadius: "50px" }}
          >
            Save
          </button>
        </div>
      </div>
    );
  };

  //notifications
  const Notifications = () => {
    const [activeTab, setActiveTab] = useState("All");

    const tabs = [
      "All",
      "Orders",
      "Payments",
      "System",
      "Promotions",
      "Reviews",
    ];

    const notifications = [
      {
        id: 1,
        type: "Order Update",
        subtitle: "Order Shipped",
        message: "Your order #12345 has been shipped.",
        time: "2 hours ago",
        icon: "/images/order-icon.png",
      },
      {
        id: 2,
        type: "System Notification",
        subtitle: "System Update",
        message: "A new system update is available.",
        time: "1 day ago",
        icon: "/images/system-icon.png",
      },
      {
        id: 3,
        type: "Promotion Alert",
        subtitle: "Promotion Started",
        message: "Your promotion 'Summer Sale' is now live.",
        time: "2 days ago",
        icon: "/images/promotion-icon.png",
      },
      {
        id: 4,
        type: "Review Received",
        subtitle: "New Review",
        message: "A customer left a review for your product.",
        time: "3 days ago",
        icon: "/images/review-icon.png",
      },
      {
        id: 5,
        type: "Order Update",
        subtitle: "Order Cancelled",
        message: "Your order #98765 has been cancelled.",
        time: "4 hours ago",
        icon: "/images/order-icon.png",
      },
      {
        id: 6,
        type: "System Notification",
        subtitle: "System Maintenance",
        message: "A new system maintenance is scheduled.",
        time: "6 days ago",
        icon: "/images/system-icon.png",
      },
      {
        id: 7,
        type: "Promotion Alert",
        subtitle: "Promotion Ended",
        message: "Your promotion 'Winter Discount' has ended.",
        time: "7 days ago",
        icon: "/images/promotion-icon.png",
      },
      {
        id: 8,
        type: "Review Received",
        subtitle: "Negative Review",
        message: "A customer left a negative review for your product.",
        time: "8 days ago",
        icon: "/images/review-icon.png",
      },
    ];

    return (
      <div
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        style={{ backgroundColor: "#f9f9f9" }}
      >
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Notifications
          </h1>
          <p className="text-sm text-gray-600 sm:text-base">
            Stay updated with the latest from your shop
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6 w-[300px] overflow-x-auto rounded-lg bg-white p-4 sm:w-full sm:p-6">
          <div className="flex min-w-max gap-4 border-b sm:gap-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-1 pb-3 text-sm font-medium transition-colors sm:pb-4 sm:text-base ${
                  activeTab === tab
                    ? "text-orange-500"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-orange-500"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="w-[300px] sm:w-full rounded-lg bg-white">
          {notifications.map((notification, index) => (
            <div
              key={notification.id}
              className={`flex flex-col items-start gap-4 p-4 sm:flex-row sm:items-center sm:p-6 ${
                index !== notifications.length - 1
                  ? "border-b border-gray-100"
                  : ""
              }`}
            >
              <div className="shrink-0">
                <img
                  src={notification.icon || "/placeholder.svg"}
                  alt={notification.type}
                  className="size-10 sm:size-12"
                />
              </div>
              <div className="w-full flex-1">
                <div className="flex w-full flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-gray-900 sm:text-base">
                      {notification.type}
                    </h3>
                    <p className="mb-1 text-sm font-medium text-gray-700">
                      {notification.subtitle}
                    </p>
                    <p className="text-sm text-gray-600">
                      {notification.message}
                    </p>
                  </div>
                  <span className="mt-2 whitespace-nowrap text-xs text-gray-500 sm:ml-4 sm:mt-0 sm:text-sm">
                    {notification.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  //help line
  const HelpLine = () => {
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

    const quickAccessItems = [
      { icon: "/images/help-list-icon.png", title: "Product Listings" },
      { icon: "/images/help-cube-icon.png", title: "Orders & Shipping" },
      { icon: "/images/help-card-icon.png", title: "Payments & Withdrawals" },
      { icon: "/images/help-user-icon.png", title: "Account & Profile" },
      { icon: "/images/help-gift-icon.png", title: "Rewards & Promotions" },
      { icon: "/images/help-chart-icon.png", title: "Dashboard Tools" },
      {
        icon: "/images/help-document-icon.png",
        title: "Policies & Guidelines",
      },
    ];

    const faqs = [
      "How to list a product?",
      "What are the shipping options?",
      "How do I withdraw my earnings?",
      "How to update my profile?",
      "What are the current promotions?",
    ];

    const tickets = [
      {
        id: "#12345",
        subject: "Issue with product listing",
        status: "Open",
        lastUpdated: "2023-09-20",
        statusColor: "bg-gray-100 text-gray-700",
      },
      {
        id: "#67890",
        subject: "Payment withdrawal delay",
        status: "Resolved",
        lastUpdated: "2023-09-15",
        statusColor: "bg-green-100 text-green-700",
      },
      {
        id: "#11223",
        subject: "Account verification",
        status: "In Progress",
        lastUpdated: "2023-09-10",
        statusColor: "bg-yellow-100 text-yellow-700",
      },
    ];

    return (
      <main
        className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 bg-gray-50"
        style={{ height: "calc(1343px - 73px)" }}
      >
        {/* Title + Search */}
        <div className="mb-8">
          <h1 className="mb-4 text-base font-bold text-gray-900 sm:text-2xl">
            How can we help you?
          </h1>
          <div className="relative w-[300px] sm:w-full">
            <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search help topics"
              className="w-full border border-gray-300 bg-white pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500"
              style={{ height: "48px", borderRadius: "4px" }}
            />
          </div>
        </div>

        {/* Quick Access */}
        <div className="mb-12">
          <h2 className="mb-6 text-base font-bold text-gray-900 sm:text-xl">
            Quick Access
          </h2>
          <div className="grid w-[300px] grid-cols-2 gap-4 sm:w-full sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
            {quickAccessItems.map((item, index) => (
              <div
                key={index}
                className="flex cursor-pointer flex-col items-center justify-center border border-gray-200 bg-white p-4 text-center transition-shadow hover:shadow-md"
                style={{ borderRadius: "8px" }}
              >
                <img
                  src={item.icon || "/placeholder.svg"}
                  alt={item.title}
                  className="mb-1 size-8 sm:size-6"
                />
                <h3 className="text-xs font-medium text-gray-900 sm:text-sm">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="mb-6 text-base font-bold text-gray-900 sm:text-xl">
            Frequently Asked Questions
          </h2>
          <div className="w-[300px] space-y-3 sm:w-full">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="w-full border border-gray-200 bg-white"
                style={{ borderRadius: "12px" }}
              >
                <button
                  onClick={() =>
                    setExpandedFAQ(expandedFAQ === index ? null : index)
                  }
                  className="flex w-full items-center justify-between px-4 text-left hover:bg-gray-50 sm:px-6"
                  style={{ height: "53px", borderRadius: "12px" }}
                >
                  <span className="text-sm font-medium text-gray-900 sm:text-base">
                    {faq}
                  </span>
                  <ChevronDown
                    className={`size-4 text-gray-400 transition-transform sm:size-5 ${
                      expandedFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFAQ === index && (
                  <div className="px-4 pb-4 text-sm text-gray-600 sm:px-6">
                    <p>
                      This is the answer to the frequently asked question. More
                      detailed information would be provided here.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="mb-12">
          <h2 className="mb-6 text-base font-bold text-gray-900 sm:text-xl">
            Contact Support
          </h2>
          <div className="flex w-[200px] flex-col gap-3 sm:w-full sm:flex-row sm:gap-4">
            <Button
              onClick={() => setShowLiveChatModal(true)}
              className="rounded-full bg-[#E0622C]"
              size="sm"
            >
              Live Chat
            </Button>

            <Button
              onClick={() => setShowContactFormModal(true)}
              className="rounded-full bg-[#E0622C]"
              size="sm"
            >
              Contact Form
            </Button>

            <Button
              onClick={() => setShowSetupStoreModal(true)}
              className="rounded-full bg-[#E0622C]"
              size="sm"
            >
              How to setup store
            </Button>
          </div>
        </div>

        {/* Ticket Status */}
        <div>
          <h2 className="mb-6 text-base font-bold text-gray-900 sm:text-xl">
            Your Ticket Status
          </h2>
          <div className="w-[300px] overflow-x-auto rounded-lg border border-gray-200 bg-white sm:w-full">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Ticket ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Subject
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6">
                    Last Updated
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {tickets.map((ticket, index) => (
                  <tr key={index}>
                    <td className="whitespace-nowrap p-4 text-gray-900 sm:px-6">
                      {ticket.id}
                    </td>
                    <td className="whitespace-nowrap p-4 text-gray-900 sm:px-6">
                      {ticket.subject}
                    </td>
                    <td className="whitespace-nowrap p-4 sm:px-6">
                      <span
                        className={`inline-flex items-center justify-center text-xs font-semibold ${ticket.statusColor}`}
                        style={{
                          minWidth: "100px",
                          height: "32px",
                          borderRadius: "16px",
                        }}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap p-4 text-gray-500 sm:px-6">
                      {ticket.lastUpdated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    );
  };

  const handleNavigation = (label: string) => {
    const navigationMap: { [key: string]: string } = {
      Dashboard: "dashboard",
      "Post New Product": "postNewProduct",
      Promotions: "promotions",
      "Manage Listings": "manageListings",
      Orders: "orders",
      "Analytics & Stats": "analytics",
      "Manage My Shop": "manageMyShop",
      "Withdraw Earnings": "withdrawEarnings",
      "Coupons & Offers": "couponsOffers",
      "Customer Chats": "customerChats",
      Notifications: "notifications",
      "Help Line": "helpLine",
    };

    setCurrentView(navigationMap[label] as any);
  };

  // Show loading state while data is being fetched
  if (isLoading) {
    return null; // This will trigger the loading.tsx component
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-white transition-transform duration-300 
  lg:relative lg:translate-x-0 
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-6">
          <img src="/images/logo.png" alt="SoukLoop" className="h-8" />
          {/* Close button (mobile only) */}
          <button
            className="text-gray-600 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex max-h-screen flex-1 flex-col overflow-y-auto sm:overflow-y-visible">
          <nav className="flex-1 px-4">
            {sidebarItems.map((item, index) => (
              <div key={index} className="mb-1">
                <button
                  onClick={() => {
                    handleNavigation(item.label);
                    setSidebarOpen(false); // close sidebar on mobile after navigation
                  }}
                  className={`flex h-[52px] w-[208px] items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors ${
                    (item.label === "Dashboard" &&
                      currentView === "dashboard") ||
                    (item.label === "Post New Product" &&
                      currentView === "postNewProduct") ||
                    (item.label === "Promotions" &&
                      currentView === "promotions") ||
                    (item.label === "Manage Listings" &&
                      currentView === "manageListings") ||
                    (item.label === "Orders" && currentView === "orders") ||
                    (item.label === "Analytics & Stats" &&
                      currentView === "analytics") ||
                    (item.label === "Manage My Shop" &&
                      currentView === "manageMyShop") ||
                    (item.label === "Withdraw Earnings" &&
                      currentView === "withdrawEarnings") ||
                    (item.label === "Coupons & Offers" &&
                      currentView === "couponsOffers") ||
                    (item.label === "Customer Chats" &&
                      currentView === "customerChats") ||
                    (item.label === "Notifications" &&
                      currentView === "notifications") ||
                    (item.label === "Help Line" && currentView === "helpLine")
                      ? "bg-orange-500 text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <item.icon className="size-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </div>
            ))}
            <div className="mb-1">
              <button
                onClick={() => setShowLogoutModal(true)}
                className="flex h-[52px] w-[208px] items-center gap-3 rounded-2xl bg-orange-50 px-4 py-3 text-orange-500 transition-colors hover:bg-orange-100"
              >
                <User className="size-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </nav>

          {/* Sidebar Bottom Card */}
          <div className="p-4 pt-8">
            <div className="relative rounded-2xl bg-orange-500 p-4 text-center text-white">
              <div className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-white">
                <img
                  src="/images/crown-icon.png"
                  alt="Crown"
                  className="size-6"
                />
              </div>
              <div className="pt-6">
                <h3 className="mb-2 font-semibold">
                  Maximize Your Productivity
                </h3>
                <p className="mb-6 text-sm leading-relaxed opacity-90">
                  Boost Your Business with Unlimited Listings and Features
                </p>
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="w-full rounded-lg bg-white py-2 text-sm font-medium text-black transition-colors hover:bg-gray-50"
                >
                  Upgrade
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="flex flex-1 flex-col"
        style={{ backgroundColor: "#f9f9f9" }}
      >
        {/*<header className="flex items-center justify-between border-b bg-white p-4 sm:px-8">
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl">
            Seller Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <img
              src="/images/notification-bell.png"
              alt="Notifications"
              className="size-7"  
            />
            <img
              src="/images/profile-avatar-header.png"
              alt="Profile"
              className="size-8 rounded-full"
            />*/}
        {/* Mobile menu toggle */}
        {/*<button
              className="text-gray-600 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
          </div>
        </header>*/}

        <SellerHeader
          setActiveSection={setActiveSection}
          setSidebarOpen={setSidebarOpen}
          setShowLogoutModal={setShowLogoutModal}
          setCurrentView={setCurrentView}
        />

        {/* Dashboard & Other Views */}
        {currentView === "dashboard" && (
          <div className="flex-1 space-y-5 p-3 sm:space-y-8 sm:p-6">
            {/* ================= WELCOME HEADER ================= */}
            <div className="flex flex-row gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <h1 className="text-base font-bold text-gray-900 sm:text-2xl">
                Welcome Seller_name 👋
              </h1>
              <div className="relative">
                <button
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-medium text-white hover:bg-orange-600 sm:px-4 sm:text-base"
                >
                  {currentStatus} ✓
                </button>

                {/* Status Dropdown */}
                {showStatusDropdown && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-40 rounded-lg border border-gray-200 bg-white py-2 shadow-lg sm:w-48">
                    <button
                      onClick={() => {
                        setCurrentStatus("Active");
                        setShowStatusDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-50 ${
                        currentStatus === "Active"
                          ? "font-medium text-orange-500"
                          : "text-gray-700"
                      }`}
                    >
                      Active
                    </button>
                    {[
                      "Vacation Mode",
                      "Temporarily Disable",
                      "Deactivate Account",
                    ].map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          setCurrentStatus(status);
                          setShowStatusDropdown(false);
                          setShowStatusModal(true);
                        }}
                        className={`w-full px-4 py-2 text-left hover:bg-gray-50 ${
                          currentStatus === status
                            ? "font-medium text-orange-500"
                            : "text-gray-700"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ================= METRICS ================= */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
              {metrics.map((metric, index) => (
                <div
                  key={index}
                  className="w-[300px] rounded-lg border border-gray-200 bg-white p-3 sm:w-[48%] sm:p-6 lg:w-[23%]"
                >
                  <div className="mb-2 flex items-center justify-between sm:mb-4">
                    <div
                      className={`size-8 sm:size-12 ${metric.bgColor} flex items-center justify-center rounded-lg`}
                    >
                      <img
                        src={metric.icon || "/placeholder.svg"}
                        alt={metric.title}
                        className="size-4 sm:size-6"
                      />
                    </div>
                  </div>
                  <h3 className="mb-1 text-xs font-medium text-gray-600 sm:text-sm">
                    {metric.title}
                  </h3>
                  <p className="mb-2 text-lg font-bold text-gray-900 sm:text-2xl">
                    {metric.value}
                  </p>
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-xs sm:text-sm ${
                        metric.changeType === "up"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {metric.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* ================= SALES DETAILS ================= */}
            <div className="w-[300px] rounded-lg border border-gray-200 bg-white p-4 sm:w-full sm:p-6">
              <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <h2 className="text-sm font-semibold text-gray-900 sm:text-lg">
                  Sales Details
                </h2>
                <select className="rounded-lg border border-gray-300 px-3 py-1 text-xs sm:text-sm">
                  <option>October</option>
                </select>
              </div>
              <div className="h-52 sm:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#f97316"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* ================= ORDERS DETAILS ================= */}
            <div className="w-[300px] rounded-lg border border-gray-200 bg-white sm:w-full ">
              <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
                <h2 className="text-sm font-semibold text-gray-900 sm:text-lg">
                  Orders Details
                </h2>
                <select className="rounded-lg border border-gray-300 px-3 py-1 text-xs sm:text-sm">
                  <option>October</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-[10px] font-medium uppercase text-gray-500 sm:px-6 sm:text-xs">
                        Product Name
                      </th>
                      <th className="px-4 py-3 text-left text-[10px] font-medium uppercase text-gray-500 sm:px-6 sm:text-xs">
                        Location
                      </th>
                      <th className="px-4 py-3 text-left text-[10px] font-medium uppercase text-gray-500 sm:px-6 sm:text-xs">
                        Date - Time
                      </th>
                      <th className="px-4 py-3 text-left text-[10px] font-medium uppercase text-gray-500 sm:px-6 sm:text-xs">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-[10px] font-medium uppercase text-gray-500 sm:px-6 sm:text-xs">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="whitespace-nowrap px-4 py-3 sm:px-6">
                          <div className="flex items-center">
                            <img
                              src="/images/leather-bag.png"
                              alt="Product"
                              className="mr-2 size-8 rounded-lg sm:mr-3 sm:size-10"
                            />
                            <span className="text-xs font-medium text-gray-900 sm:text-sm">
                              {order.product}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500 sm:px-6 sm:text-sm">
                          {order.location}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-500 sm:px-6 sm:text-sm">
                          {order.date}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-gray-900 sm:px-6 sm:text-sm">
                          {order.amount}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 sm:px-6">
                          <span
                            className={`rounded-full px-2 py-1 text-[10px] font-medium sm:px-3 sm:text-xs ${
                              order.status === "Pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentView === "postNewProduct" && <PostNewProduct />}
        {currentView === "withdrawEarnings" && <WithdrawEarnings />}
        {currentView === "couponsOffers" && <CouponsOffers />}
        {currentView === "customerChats" && <CustomerChats />}
        {currentView === "promotions" && <Promotions />}
        {currentView === "manageListings" && <ManageListings />}
        {currentView === "orders" && <Orders setCurrentView={setCurrentView} />}
        {currentView === "analytics" && <AnalyticsStats />}
        {currentView === "manageMyShop" && <ManageMyShop />}
        {currentView === "notifications" && <Notifications />}
        {currentView === "helpLine" && <HelpLine />}

        {/* MODAL: Edit Product Details */}
        {showEditProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-lg md:p-8">
              {/* Close Button */}
              <button
                onClick={() => setShowEditProductModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              {/* Header */}
              <div className="mb-8">
                <h1 className="mb-2 text-3xl font-bold text-black">
                  Edit product details
                </h1>
                <p className="text-gray-500">
                  Share clear info about your product to help it sell faster.
                </p>
              </div>

              {/* Product Media Grid */}
              <div className="mb-8">
                <h2 className="mb-3 text-lg font-semibold text-black">
                  Product Images & Video
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {productImages.slice(0, 7).map((img, index) => (
                    <div key={index} className="relative group">
                      <Image
                        src={img || "/placeholder.svg"}
                        alt={`Product image ${index + 1}`}
                        width={300}
                        height={300}
                        className="h-40 w-full rounded-lg object-cover"
                      />
                      {/* Edit Overlay */}
                      <div className="absolute inset-0 hidden items-center justify-center rounded-lg bg-black/40 group-hover:flex">
                        <button className="rounded-full bg-white p-2 shadow hover:bg-gray-100">
                          <Image
                            src="/images/edit-icon.png"
                            alt="Edit"
                            width={20}
                            height={20}
                          />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Video Upload Slot (replacing 8th image) */}
                  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center hover:border-orange-400 transition">
                    <h3 className="mb-2 text-sm font-semibold text-black">
                      Upload Product Video
                    </h3>
                    <p className="mb-3 text-xs text-gray-500">
                      (Optional) Add one short video to showcase your product.
                    </p>
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      id="videoUpload"
                      onChange={(e) =>
                        setProductVideo(e.target.files?.[0] ?? null)
                      }
                    />
                    <label
                      htmlFor="videoUpload"
                      className="cursor-pointer rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
                    >
                      Upload Video
                    </label>
                    {productVideo && (
                      <p className="mt-2 text-xs text-gray-600 truncate max-w-[180px]">
                        🎥 {productVideo.name}
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Maximum 7 images and 1 video allowed
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-6">
                {/* Price and Size Row */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">
                      Price
                    </label>
                    <Input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="h-[56px] w-full rounded-[12px] border border-gray-200 bg-white px-4 text-gray-500 md:w-[380.5px]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">
                      Size
                    </label>
                    <Select value={size} onValueChange={setSize}>
                      <SelectTrigger className="h-[56px] w-full rounded-[12px] border border-gray-200 bg-white px-4 text-gray-500 md:w-[380.5px] [&>svg]:hidden">
                        <SelectValue
                          placeholder="Select size"
                          className="text-gray-500"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="xs">XS</SelectItem>
                        <SelectItem value="s">S</SelectItem>
                        <SelectItem value="m">M</SelectItem>
                        <SelectItem value="l">L</SelectItem>
                        <SelectItem value="xl">XL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-black">
                    Description
                  </label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-32 w-full resize-none rounded-lg border border-gray-200 bg-white p-4"
                    placeholder=""
                  />
                </div>

                {/* Category and Condition Row */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">
                      Category
                    </label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="h-[56px] w-full rounded-[12px] border border-gray-200 bg-white px-4 md:w-[380.5px] [&>svg]:hidden">
                        <SelectValue
                          placeholder="Select category"
                          className="text-gray-500"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bags">Bags</SelectItem>
                        <SelectItem value="clothing">Clothing</SelectItem>
                        <SelectItem value="shoes">Shoes</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-black">
                      Condition
                    </label>
                    <Select value={condition} onValueChange={setCondition}>
                      <SelectTrigger className="h-[56px] w-full rounded-[12px] border border-gray-200 bg-white px-4 md:w-[380.5px] [&>svg]:hidden">
                        <SelectValue
                          placeholder="Select condition"
                          className="text-gray-500"
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="like-new">Like New</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-12 flex justify-end gap-4 pt-6">
                  <Button
                    variant="outline"
                    className="h-[52px] rounded-[50px] border-gray-200 bg-transparent px-8 text-orange-500 hover:bg-gray-50"
                    onClick={() => setShowEditProductModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button className="h-[52px] rounded-[50px] bg-orange-500 px-8 text-white hover:bg-orange-600">
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* upgrade model */}
        {showUpgradeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm">
            <div className="relative mx-4 w-full max-w-md rounded-2xl bg-white p-8 text-center">
              <div className="mb-6 flex items-center justify-center">
                <img
                  src="/images/crown-icon.png"
                  alt="Crown"
                  className="size-16"
                />
              </div>

              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Upgrade your plan to unlock editing
              </h2>

              <p className="mb-8 leading-relaxed text-gray-600">
                Upgrade to a higher plan to gain full access to edit and
                customize your profile, helping you showcase your products or
                services more effectively.
              </p>

              {/* Upgrade Now → close this and open the next modal */}
              <button
                onClick={() => {
                  setShowUpgradeModal(false);
                  setShowUpgradePlanModal(true);
                }}
                className="w-full rounded-full bg-orange-500 py-4 font-medium text-white transition-colors hover:bg-orange-600"
              >
                Upgrade Now
              </button>

              {/* Close button */}
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="absolute right-4 top-4 flex size-8 items-center justify-center text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {showUpgradePlanModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4 backdrop-blur-sm">
            <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-8">
              {/* Close button */}
              <button
                onClick={() => setShowUpgradePlanModal(false)}
                className="absolute right-4 top-4 flex size-8 items-center justify-center text-gray-400 hover:text-gray-600"
              >
                ×
              </button>

              {/* Header */}
              <div className="mb-2 flex items-center justify-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900">Upgrade To</h1>
                <img
                  src="/images/pro-badge.png"
                  alt="PRO"
                  className="h-8 w-20 object-contain"
                />
              </div>
              <p className="mb-8 text-center text-lg text-gray-700">
                Get Unlimited Access to all Features
              </p>

              {/* Plans (same as before) */}
              <div className="mb-6 space-y-3">
                {[
                  {
                    id: "weekly",
                    title: "Feature 1 Ad Weekly",
                    description: "Reach up to 4 times more buyers",
                    price: "$4.99",
                  },
                  {
                    id: "14days",
                    title: "Feature 1 Ad 14 Days",
                    description: "Reach up to 6 times more buyers",
                    price: "$9.99",
                  },
                  {
                    id: "30days",
                    title: "Feature 1 Ad 30 Days",
                    description: "Reach up to 8 times more buyers",
                    price: "$29.99",
                  },
                ].map((plan) => (
                  <label
                    key={plan.id}
                    className={`block cursor-pointer rounded-2xl border-2 p-4 transition-colors ${
                      selectedPlan === plan.id
                        ? "border-[#E55A3C] bg-[#FFF5F3]"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="plan"
                          value={plan.id}
                          checked={selectedPlan === plan.id}
                          onChange={(e) => setSelectedPlan(e.target.value)}
                          className="size-5 border-2 border-gray-300 text-[#E55A3C] focus:ring-2 focus:ring-[#E55A3C]"
                        />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {plan.title}
                          </h3>
                          <p className="text-gray-600">{plan.description}</p>
                        </div>
                      </div>
                      <p className="text-xl font-bold text-gray-900">
                        {plan.price}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              <p className="mb-8 text-center text-gray-600">
                No Commitment. Cancel Anytime.
              </p>

              {/* Proceed to Payment */}
              <button
                onClick={() => {
                  setShowUpgradePlanModal(false);
                  setShowPaymentOptionModal(true); // if you have payment modal next
                }}
                className="w-full rounded-[50px] bg-[#E55A3C] py-4 text-lg font-semibold text-white transition-colors hover:bg-[#D14B2F]"
                style={{ height: "56px" }}
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {/* create offer model */}
        {showCreateOfferModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-sm sm:p-8">
              {/* Close button */}
              <button
                onClick={() => setShowCreateOfferModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              {/* Title */}
              <h1 className="mb-6 text-xl font-bold text-black sm:mb-8 sm:text-3xl">
                Create a discount offer
              </h1>

              {/* 🧠 State setup (put these at the top of your component) */}
              {/*
      const [discountTitle, setDiscountTitle] = useState("");
      const [discountType, setDiscountType] = useState("percentage");
      const [discountValue, setDiscountValue] = useState("");
      const [startDate, setStartDate] = useState("");
      const [endDate, setEndDate] = useState("");
      const [eligibleProduct, setEligibleProduct] = useState("");
      const [applyToAllProducts, setApplyToAllProducts] = useState(false);
      */}

              {/* Live Validation Computed */}
              {(() => {
                const allFilled =
                  discountTitle.trim() &&
                  discountValue.trim() &&
                  startDate.trim() &&
                  endDate.trim() &&
                  eligibleProduct;
                const isValid = !!allFilled;

                return (
                  <>
                    <div className="mb-6 space-y-4 sm:space-y-6">
                      {/* Discount Title */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="discount-title"
                          className="text-sm text-gray-700 sm:text-base"
                        >
                          Discount title
                        </Label>
                        <Input
                          id="discount-title"
                          value={discountTitle}
                          onChange={(e) => setDiscountTitle(e.target.value)}
                          placeholder="e.g. Summer Sale"
                          className={`h-12 w-full rounded-xl text-sm text-gray-700 sm:h-14 sm:text-base transition-colors duration-200 ${
                            discountTitle.trim()
                              ? "border border-gray-200 focus:border-orange-400"
                              : "border border-red-500"
                          }`}
                        />
                      </div>

                      {/* Discount Type Toggle */}
                      <div className="flex flex-row gap-3 sm:flex-row sm:gap-4">
                        <button
                          type="button"
                          onClick={() => setDiscountType("percentage")}
                          className={`flex h-10 items-center gap-3 rounded-full border-2 px-4 py-1 transition-colors ${
                            discountType === "percentage"
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          <div
                            className={`flex size-4 items-center justify-center rounded-full border-2 ${
                              discountType === "percentage"
                                ? "border-orange-500"
                                : "border-gray-300"
                            }`}
                          >
                            {discountType === "percentage" && (
                              <div className="size-2 rounded-full bg-orange-500" />
                            )}
                          </div>
                          <span className="text-[12px] font-medium text-black sm:text-base">
                            Percentage
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDiscountType("fixed")}
                          className={`flex h-10 items-center gap-3 rounded-full border-2 px-4 py-1 transition-colors ${
                            discountType === "fixed"
                              ? "border-orange-500 bg-orange-50"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          <div
                            className={`flex size-4 items-center justify-center rounded-full border-2 ${
                              discountType === "fixed"
                                ? "border-orange-500"
                                : "border-gray-300"
                            }`}
                          >
                            {discountType === "fixed" && (
                              <div className="size-2 rounded-full bg-orange-500" />
                            )}
                          </div>
                          <span className="text-[12px] font-medium text-black sm:text-base">
                            Fixed amount
                          </span>
                        </button>
                      </div>

                      {/* Discount Value */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="discount-value"
                          className="text-sm text-gray-700 sm:text-base"
                        >
                          Discount value
                        </Label>
                        <Input
                          id="discount-value"
                          value={discountValue}
                          onChange={(e) => setDiscountValue(e.target.value)}
                          placeholder="e.g. 10"
                          className={`h-12 w-full rounded-xl text-sm text-gray-700 sm:h-14 sm:text-base transition-colors duration-200 ${
                            discountValue.trim()
                              ? "border border-gray-200 focus:border-orange-400"
                              : "border border-red-500"
                          }`}
                        />
                      </div>

                      {/* Date Fields */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label
                            htmlFor="start-date"
                            className="text-sm text-gray-700 sm:text-base"
                          >
                            Start date
                          </Label>
                          <Input
                            id="start-date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            placeholder="MM/DD/YYYY"
                            className={`h-12 w-full rounded-xl text-sm text-gray-700 sm:h-14 sm:text-base transition-colors duration-200 ${
                              startDate.trim()
                                ? "border border-gray-200 focus:border-orange-400"
                                : "border border-red-500"
                            }`}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="end-date"
                            className="text-sm text-gray-700 sm:text-base"
                          >
                            End date
                          </Label>
                          <Input
                            id="end-date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            placeholder="MM/DD/YYYY"
                            className={`h-12 w-full rounded-xl text-sm text-gray-700 sm:h-14 sm:text-base transition-colors duration-200 ${
                              endDate.trim()
                                ? "border border-gray-200 focus:border-orange-400"
                                : "border border-red-500"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Eligible Products */}
                      <div className="space-y-2">
                        <Label className="text-sm text-gray-700 sm:text-base">
                          Eligible products
                        </Label>
                        <Select onValueChange={setEligibleProduct}>
                          <SelectTrigger
                            className={`h-12 w-full rounded-xl text-sm text-gray-700 sm:h-14 sm:text-base transition-colors duration-200 ${
                              eligibleProduct
                                ? "border border-gray-200 focus:border-orange-400"
                                : "border border-red-500"
                            }`}
                          >
                            <SelectValue placeholder="Select products" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="product1">Product 1</SelectItem>
                            <SelectItem value="product2">Product 2</SelectItem>
                            <SelectItem value="product3">Product 3</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Apply to all products toggle */}
                      <div className="flex items-center justify-between py-2">
                        <Label className="text-sm text-gray-700 sm:text-base">
                          Apply to all products
                        </Label>
                        <Switch
                          checked={applyToAllProducts}
                          onCheckedChange={setApplyToAllProducts}
                          className="data-[state=checked]:bg-orange-500"
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-6 flex flex-col justify-end gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                      <Button
                        variant="outline"
                        onClick={() => setShowCreateOfferModal(false)}
                        className="h-11 w-full rounded-full border-gray-200 bg-transparent text-sm text-gray-600 hover:bg-gray-50 sm:h-[48px] sm:w-[125px] sm:text-base"
                      >
                        Cancel
                      </Button>
                      <Button
                        disabled={!isValid}
                        className={`h-11 w-full rounded-full text-sm sm:h-[48px] sm:w-[125px] sm:text-base transition-colors ${
                          isValid
                            ? "bg-orange-500 text-white hover:bg-orange-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Send Offer
                      </Button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* report user model */}
        {showReportUserModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-8 shadow-sm">
              {/* Close */}
              <button
                onClick={() => setShowReportUserModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              {/* Header */}
              <div className="mb-6">
                <h1 className="mb-2 text-2xl font-bold text-gray-900">
                  Report Issue
                </h1>
                <p className="text-sm text-gray-600">
                  Report any issue about an order, product, or seller and upload
                  details for review.
                </p>
              </div>

              {/* Validation */}
              {(() => {
                const allFilled =
                  reportForm.name.trim() &&
                  reportForm.email.trim() &&
                  reportForm.category.trim() &&
                  reportForm.description.trim();
                const isValid = !!allFilled;

                return (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!isValid) return;
                      setShowSuccessPopup(true);
                    }}
                    className="space-y-6"
                  >
                    {/* Name */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-sm font-medium text-gray-900"
                      >
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={reportForm.name}
                        onChange={(e) =>
                          setReportForm({ ...reportForm, name: e.target.value })
                        }
                        placeholder="Enter Your Name"
                        className={`h-14 rounded-xl text-sm transition-colors duration-200 ${
                          reportForm.name.trim()
                            ? "border-gray-200 focus:border-orange-400"
                            : "border-red-500"
                        }`}
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-900"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={reportForm.email}
                        onChange={(e) =>
                          setReportForm({
                            ...reportForm,
                            email: e.target.value,
                          })
                        }
                        placeholder="Enter Your Email"
                        className={`h-14 rounded-xl text-sm transition-colors duration-200 ${
                          reportForm.email.trim()
                            ? "border-gray-200 focus:border-orange-400"
                            : "border-red-500"
                        }`}
                      />
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-900">
                        Issue Category
                      </Label>
                      <Select
                        value={reportForm.category}
                        onValueChange={(val) =>
                          setReportForm({ ...reportForm, category: val })
                        }
                      >
                        <SelectTrigger
                          className={`h-14 w-full rounded-xl text-sm transition-colors duration-200 ${
                            reportForm.category
                              ? "border-gray-200 focus:border-orange-400"
                              : "border-red-500"
                          }`}
                        >
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="order">Order Issue</SelectItem>
                          <SelectItem value="product">Product Issue</SelectItem>
                          <SelectItem value="payment">Payment Issue</SelectItem>
                          <SelectItem value="user">User Issue</SelectItem>
                          <SelectItem value="delivery">
                            Delivery Issue
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-900">
                        Describe Your Issue
                      </Label>
                      <Textarea
                        value={reportForm.description}
                        onChange={(e) =>
                          setReportForm({
                            ...reportForm,
                            description: e.target.value,
                          })
                        }
                        placeholder="Type your message..."
                        className={`min-h-[120px] resize-none rounded-xl text-sm transition-colors duration-200 ${
                          reportForm.description.trim()
                            ? "border-gray-200 focus:border-orange-400"
                            : "border-red-500"
                        }`}
                      />
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-900">
                        Upload Image (Optional)
                      </Label>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          setUploadedImages((prev) => [...prev, ...files]);
                        }}
                        className="block w-full text-sm text-gray-500"
                      />
                      {uploadedImages.length > 0 && (
                        <ul className="space-y-1 text-sm text-gray-600">
                          {uploadedImages.map((file, i) => (
                            <li
                              key={i}
                              className="flex items-center justify-between rounded bg-gray-50 p-2"
                            >
                              {file.name}
                              <button
                                type="button"
                                onClick={() =>
                                  setUploadedImages((prev) =>
                                    prev.filter((_, idx) => idx !== i)
                                  )
                                }
                                className="text-red-500 hover:text-red-700"
                              >
                                Remove
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        type="button"
                        onClick={() => setShowReportUserModal(false)}
                        className="h-12 flex-1 rounded-full bg-orange-100 text-orange-600 hover:bg-orange-200"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={!isValid}
                        className={`h-12 flex-1 rounded-full text-white transition-colors duration-200 ${
                          isValid
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Submit
                      </Button>
                    </div>
                  </form>
                );
              })()}
            </div>
          </div>
        )}

        {/* Success Popup */}
        {showSuccessPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center">
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>
              <div className="mb-6">
                <Check className="mx-auto size-12 text-orange-500" />
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                Report Submitted
              </h2>
              <p className="mb-6 text-gray-600">
                Your report has been submitted successfully. Our team will
                review it shortly.
              </p>
              <Button
                onClick={() => {
                  setShowSuccessPopup(false);
                  setShowReportUserModal(false);
                }}
                className="h-12 w-full rounded-full bg-orange-500 text-white hover:bg-orange-600"
              >
                Done
              </Button>
            </div>
          </div>
        )}

        {/* payment option model for adding products */}
        {showPaymentOptionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 sm:p-8">
              {/* Close Button */}
              <button
                onClick={() => setShowPaymentOptionModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              <div className="mb-0 w-full rounded-2xl border-0 bg-white shadow-none">
                <h1 className="mb-6 text-xl font-semibold text-gray-900 sm:mb-8 sm:text-2xl">
                  Payment Option
                </h1>

                {/* Payment Methods */}
                <div
                  className={`mb-6 grid grid-cols-2 gap-4 sm:mb-8 sm:grid-cols-4 ${
                    !selectedMethod
                      ? "border border-red-500 rounded-lg p-2"
                      : ""
                  }`}
                >
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all sm:p-6 ${
                        selectedMethod === method.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-3 text-center">
                        <div className="flex size-8 items-center justify-center">
                          <Image
                            src={method.icon || "/placeholder.svg"}
                            alt={method.name}
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {method.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card Info */}
                <div className="mb-6 space-y-6">
                  <div>
                    <Label
                      htmlFor="nameOnCard"
                      className="mb-2 block text-sm font-medium text-gray-900"
                    >
                      Name on Card
                    </Label>
                    <Input
                      id="nameOnCard"
                      value={formData.nameOnCard}
                      onChange={(e) =>
                        handleInputChange("nameOnCard", e.target.value)
                      }
                      placeholder="Enter name as on card"
                      className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                        !formData.nameOnCard.trim()
                          ? "border-red-500"
                          : "border-gray-200 focus:border-orange-400"
                      } focus:ring-1 focus:ring-orange-400`}
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="cardNumber"
                      className="mb-2 block text-sm font-medium text-gray-900"
                    >
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      value={formData.cardNumber}
                      onChange={(e) =>
                        handleInputChange("cardNumber", e.target.value)
                      }
                      placeholder="1234 5678 9012 3456"
                      className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                        !formData.cardNumber.trim()
                          ? "border-red-500"
                          : "border-gray-200 focus:border-orange-400"
                      } focus:ring-1 focus:ring-orange-400`}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="expireDate"
                        className="mb-2 block text-sm font-medium text-gray-900"
                      >
                        Expire Date
                      </Label>
                      <Input
                        id="expireDate"
                        placeholder="MM/YY"
                        value={formData.expireDate}
                        onChange={(e) =>
                          handleInputChange("expireDate", e.target.value)
                        }
                        className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                          !formData.expireDate.trim()
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-400"
                        } focus:ring-1 focus:ring-orange-400`}
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="cvc"
                        className="mb-2 block text-sm font-medium text-gray-900"
                      >
                        CVC
                      </Label>
                      <Input
                        id="cvc"
                        value={formData.cvc}
                        onChange={(e) =>
                          handleInputChange("cvc", e.target.value)
                        }
                        placeholder="123"
                        className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                          !formData.cvc.trim()
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-400"
                        } focus:ring-1 focus:ring-orange-400`}
                      />
                    </div>
                  </div>
                </div>

                {/* Primary Payment Switch */}
                <div className="mb-4 flex items-center space-x-3">
                  <Switch
                    id="primary-payment"
                    checked={isPrimary}
                    onCheckedChange={setIsPrimary}
                    className="data-[state=checked]:bg-orange-500"
                  />
                  <Label
                    htmlFor="primary-payment"
                    className="text-sm font-medium text-gray-900"
                  >
                    Set as Primary Payment Method
                  </Label>
                </div>

                {/* Info Note */}
                <div className="mb-6 sm:mb-8">
                  <p className="flex items-start text-sm text-gray-600">
                    <span className="mr-2 text-orange-500">•</span>
                    We will send your payment details to your registered email
                    after saving this payment method.
                  </p>
                </div>

                {/* ✅ Action Buttons */}
                {(() => {
                  const allFilled =
                    selectedMethod &&
                    formData.nameOnCard.trim() &&
                    formData.cardNumber.trim() &&
                    formData.expireDate.trim() &&
                    formData.cvc.trim();

                  return (
                    <div className="flex flex-col justify-end gap-4 sm:flex-row">
                      <Button
                        variant="outline"
                        className="h-12 w-full rounded-lg border-orange-200 bg-orange-50 text-orange-500 hover:border-orange-300 hover:bg-orange-100 sm:h-14 sm:w-[297px]"
                        onClick={() => setShowPaymentOptionModal(false)}
                      >
                        Cancel
                      </Button>

                      <Button
                        disabled={!allFilled}
                        onClick={handleConfirmPayment}
                        className={`h-12 w-full rounded-lg sm:h-14 sm:w-[297px] transition-colors duration-200 ${
                          allFilled
                            ? "bg-orange-500 text-white hover:bg-orange-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Save
                      </Button>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {showVerificationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="flex w-full max-w-sm sm:max-w-md lg:max-w-lg flex-col max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-4 sm:p-6 lg:p-8">
              {/* Header */}
              <h2 className="mb-2 text-lg font-bold text-black sm:mb-4 sm:text-xl lg:text-2xl">
                Enter 6-Digit Code
              </h2>
              <p className="mb-4 text-xs text-gray-600 sm:mb-6 sm:text-sm lg:text-sm">
                Enter the 6-digit code sent to info*****gmail.com
              </p>

              {/* Code Inputs */}
              <div className="mb-4 flex justify-center gap-2 sm:gap-3 lg:gap-4">
                {verificationCode.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    className="size-10 sm:size-12 lg:size-12 rounded-xl border-2 border-gray-200 text-center text-base sm:text-lg lg:text-2xl font-semibold focus:border-orange-500 focus:outline-none"
                    maxLength={1}
                  />
                ))}
              </div>

              {/* Countdown */}
              <p className="mb-4 text-center text-xs sm:text-sm lg:text-base text-gray-500">
                Resend code in 00:{countdown.toString().padStart(2, "0")}
              </p>

              {/* Confirm Button */}
              <Button
                className="mx-auto h-11 sm:h-12 lg:h-14 w-full sm:w-[300px] lg:w-[436px] rounded-full bg-orange-500 text-sm sm:text-base lg:text-lg font-semibold text-white hover:bg-orange-600"
                onClick={() => {
                  setShowPaymentOptionModal(false);
                  handleVerificationConfirm();
                }}
              >
                Confirm
              </Button>
            </div>
          </div>
        )}

        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative flex max-h-[90vh] w-full max-w-md flex-col items-center overflow-y-auto rounded-2xl bg-white p-4 sm:p-8">
              {/* Close Button */}
              <button
                onClick={handleCloseSuccess}
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800 sm:right-6 sm:top-6"
              >
                ×
              </button>

              {/* Icon */}
              <Image
                src="/icons/checkmark-icon.png"
                alt="Success"
                width={80}
                height={80}
                className="mb-6 mt-4 object-contain sm:mb-8"
              />

              {/* Title */}
              <h2 className="mb-4 text-center text-2xl font-bold text-black sm:mb-6 sm:text-4xl">
                Product Uploaded
              </h2>

              {/* Description */}
              <p className="mb-8 px-2 text-center text-base leading-relaxed text-gray-600 sm:mb-12 sm:px-4 sm:text-lg">
                Your product has been submitted for review and will be published
                automatically once verified
              </p>

              {/* Action Buttons */}
              <div className="mt-[-10px] flex w-full flex-col gap-3 px-2 sm:mt-[-20px] sm:flex-row sm:gap-4 sm:px-4">
                <Button
                  variant="outline"
                  className="h-12 flex-1 rounded-full border-orange-200 bg-orange-50 text-base font-semibold text-orange-500 hover:border-orange-300 hover:bg-orange-100 sm:h-14 sm:text-lg"
                >
                  View Products
                </Button>
                <Button className="h-12 flex-1 rounded-full bg-orange-500 text-base font-semibold text-white hover:bg-orange-600 sm:h-14 sm:text-lg">
                  Add More
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* payment option model for withdraw edit */}
        {showPaymentOptionModalWithdraw && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-gray-200 bg-white p-4 sm:p-8">
              {/* Close Button */}
              <button
                onClick={() => setShowPaymentOptionModalWithdraw(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              <div className="mb-0 w-full rounded-2xl border-0 bg-white shadow-none">
                <h1 className="mb-6 text-xl font-semibold text-gray-900 sm:mb-8 sm:text-2xl">
                  Payment Option
                </h1>

                {/* Payment Methods */}
                <div
                  className={`mb-6 grid grid-cols-2 gap-4 sm:mb-8 sm:grid-cols-4 ${
                    !selectedMethod
                      ? "border border-red-500 rounded-lg p-2"
                      : ""
                  }`}
                >
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all sm:p-6 ${
                        selectedMethod === method.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-3 text-center">
                        <div className="flex size-8 items-center justify-center">
                          <Image
                            src={method.icon || "/placeholder.svg"}
                            alt={method.name}
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {method.name}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Card Info */}
                <div className="mb-6 space-y-6">
                  {/* Name on Card */}
                  <div>
                    <Label
                      htmlFor="nameOnCard"
                      className="mb-2 block text-sm font-medium text-gray-900"
                    >
                      Name on Card
                    </Label>
                    <Input
                      id="nameOnCard"
                      value={formData.nameOnCard}
                      onChange={(e) =>
                        handleInputChange("nameOnCard", e.target.value)
                      }
                      placeholder="Enter name as on card"
                      className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                        !formData.nameOnCard.trim()
                          ? "border-red-500"
                          : "border-gray-200 focus:border-orange-400"
                      } focus:ring-1 focus:ring-orange-400`}
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <Label
                      htmlFor="cardNumber"
                      className="mb-2 block text-sm font-medium text-gray-900"
                    >
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      value={formData.cardNumber}
                      onChange={(e) =>
                        handleInputChange("cardNumber", e.target.value)
                      }
                      placeholder="1234 5678 9012 3456"
                      className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                        !formData.cardNumber.trim()
                          ? "border-red-500"
                          : "border-gray-200 focus:border-orange-400"
                      } focus:ring-1 focus:ring-orange-400`}
                    />
                  </div>

                  {/* Expiry + CVC */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="expireDate"
                        className="mb-2 block text-sm font-medium text-gray-900"
                      >
                        Expire Date
                      </Label>
                      <Input
                        id="expireDate"
                        placeholder="MM/YY"
                        value={formData.expireDate}
                        onChange={(e) =>
                          handleInputChange("expireDate", e.target.value)
                        }
                        className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                          !formData.expireDate.trim()
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-400"
                        } focus:ring-1 focus:ring-orange-400`}
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="cvc"
                        className="mb-2 block text-sm font-medium text-gray-900"
                      >
                        CVC
                      </Label>
                      <Input
                        id="cvc"
                        value={formData.cvc}
                        onChange={(e) =>
                          handleInputChange("cvc", e.target.value)
                        }
                        placeholder="123"
                        className={`h-12 w-full rounded-lg border px-4 text-gray-700 transition-colors duration-200 ${
                          !formData.cvc.trim()
                            ? "border-red-500"
                            : "border-gray-200 focus:border-orange-400"
                        } focus:ring-1 focus:ring-orange-400`}
                      />
                    </div>
                  </div>
                </div>

                {/* Primary Payment Switch */}
                <div className="mb-4 flex items-center space-x-3">
                  <Switch
                    id="primary-payment"
                    checked={isPrimary}
                    onCheckedChange={setIsPrimary}
                    className="data-[state=checked]:bg-orange-500"
                  />
                  <Label
                    htmlFor="primary-payment"
                    className="text-sm font-medium text-gray-900"
                  >
                    Set as Primary Payment Method
                  </Label>
                </div>

                {/* Info Note */}
                <div className="mb-6 sm:mb-8">
                  <p className="flex items-start text-sm text-gray-600">
                    <span className="mr-2 text-orange-500">•</span>
                    We will send withdrawal details to your registered email
                    after successful verification.
                  </p>
                </div>

                {/* ✅ Action Buttons */}
                {(() => {
                  const allFilled =
                    selectedMethod &&
                    formData.nameOnCard.trim() &&
                    formData.cardNumber.trim() &&
                    formData.expireDate.trim() &&
                    formData.cvc.trim();

                  return (
                    <div className="flex flex-col justify-end gap-4 sm:flex-row">
                      <Button
                        variant="outline"
                        className="h-12 w-full rounded-lg border-orange-200 bg-orange-50 text-orange-500 hover:border-orange-300 hover:bg-orange-100 sm:h-14 sm:w-[297px]"
                        onClick={() => setShowPaymentOptionModalWithdraw(false)}
                      >
                        Discard
                      </Button>

                      <Button
                        disabled={!allFilled}
                        onClick={() => setShowVerificationModal(true)}
                        className={`h-12 w-full rounded-lg sm:h-14 sm:w-[297px] transition-colors duration-200 ${
                          allFilled
                            ? "bg-orange-500 text-white hover:bg-orange-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Save
                      </Button>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* ✅ 6-Digit Verification Popup */}
        {showVerificationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="flex max-h-[90vh] w-full max-w-md flex-col overflow-y-auto rounded-2xl bg-white p-4 sm:p-8">
              <h2 className="mb-2 text-xl font-bold text-black sm:mb-4 sm:text-2xl">
                Enter 6-Digit Code
              </h2>
              <p className="mb-4 text-sm text-gray-600 sm:mb-6 sm:text-base">
                Enter the 6-digit code sent to your email
              </p>

              {/* Code Inputs */}
              <div className="mb-4 flex justify-center gap-2 sm:gap-4">
                {verificationCode.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    className="size-10 rounded-xl border-2 border-gray-200 text-center text-lg font-semibold focus:border-orange-500 focus:outline-none sm:size-14 sm:text-2xl"
                    maxLength={1}
                  />
                ))}
              </div>

              {/* Countdown */}
              <p className="mb-4 text-center text-xs text-gray-500 sm:text-sm">
                Resend code in 00:{countdown.toString().padStart(2, "0")}
              </p>

              {/* Confirm Button */}
              <Button
                className="mx-auto h-12 w-full rounded-full bg-orange-500 text-base font-semibold text-white hover:bg-orange-600 sm:h-14 sm:w-[297px] sm:text-lg"
                onClick={() => {
                  setShowVerificationModal(false);
                  setShowPaymentOptionModalWithdraw(false);
                }}
              >
                Confirm
              </Button>
            </div>
          </div>
        )}

        {/* create new coupon model */}
        {showCreateCouponModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-lg sm:p-8">
              {/* Close button */}
              <button
                onClick={() => setShowCreateCouponModal(false)}
                className="absolute right-4 top-4 text-gray-500 hover:text-gray-800 sm:right-6 sm:top-6"
              >
                ✕
              </button>

              <h1 className="mb-4 text-xl font-bold text-black sm:mb-2 sm:text-3xl">
                Create New Coupon
              </h1>

              {/* Coupon Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!isValid) return; // prevent if fields invalid
                  // Handle submit here
                  setShowCreateCouponModal(false);
                }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Discount Title */}
                <div className="space-y-2">
                  <Label
                    htmlFor="discount-title"
                    className="text-sm font-medium text-black sm:text-base"
                  >
                    Discount title
                  </Label>
                  <Input
                    id="discount-title"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="e.g. Summer Sale"
                    className={`h-12 border ${
                      !form.title.trim() ? "border-red-500" : "border-gray-300"
                    } text-sm placeholder:text-gray-400 sm:text-base`}
                  />
                </div>

                {/* Discount Type Radio Buttons */}
                <div className="flex flex-row gap-3 sm:flex-row sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setDiscountType("percentage")}
                    className={`flex h-10 items-center gap-3 rounded-full border-2 px-4 py-1 transition-colors ${
                      discountType === "percentage"
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    <div
                      className={`flex size-4 items-center justify-center rounded-full border-2 ${
                        discountType === "percentage"
                          ? "border-orange-500"
                          : "border-gray-300"
                      }`}
                    >
                      {discountType === "percentage" && (
                        <div className="size-2 rounded-full bg-orange-500" />
                      )}
                    </div>
                    <span className="text-[12px] font-medium text-black sm:text-base">
                      Percentage
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDiscountType("fixed")}
                    className={`flex h-10 items-center gap-3 rounded-full border-2 px-4 py-1 transition-colors ${
                      discountType === "fixed"
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    <div
                      className={`flex size-4 items-center justify-center rounded-full border-2 ${
                        discountType === "fixed"
                          ? "border-orange-500"
                          : "border-gray-300"
                      }`}
                    >
                      {discountType === "fixed" && (
                        <div className="size-2 rounded-full bg-orange-500" />
                      )}
                    </div>
                    <span className="text-[12px] font-medium text-black sm:text-base">
                      Fixed amount
                    </span>
                  </button>
                </div>

                {/* Discount Value */}
                <div className="space-y-2">
                  <Label
                    htmlFor="discount-value"
                    className="text-sm font-medium text-black sm:text-base"
                  >
                    Discount value
                  </Label>
                  <Input
                    id="discount-value"
                    value={form.value}
                    onChange={(e) =>
                      setForm({ ...form, value: e.target.value })
                    }
                    placeholder="e.g. 10"
                    className={`h-12 border ${
                      !form.value.trim() ? "border-red-500" : "border-gray-300"
                    } text-sm placeholder:text-gray-400 sm:text-base`}
                  />
                </div>

                {/* Date Fields */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="start-date"
                      className="text-sm font-medium text-black sm:text-base"
                    >
                      Start date
                    </Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={form.startDate}
                      onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                      }
                      className={`h-12 border ${
                        !form.startDate.trim()
                          ? "border-red-500"
                          : "border-gray-300"
                      } text-sm placeholder:text-gray-400 sm:text-base`}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="end-date"
                      className="text-sm font-medium text-black sm:text-base"
                    >
                      End date
                    </Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={form.endDate}
                      onChange={(e) =>
                        setForm({ ...form, endDate: e.target.value })
                      }
                      className={`h-12 border ${
                        !form.endDate.trim()
                          ? "border-red-500"
                          : "border-gray-300"
                      } text-sm placeholder:text-gray-400 sm:text-base`}
                    />
                  </div>
                </div>

                {/* Eligible Products */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-black sm:text-base">
                    Eligible products
                  </Label>
                  <Select
                    value={form.products}
                    onValueChange={(val) => setForm({ ...form, products: val })}
                  >
                    <SelectTrigger
                      className={`h-12 border ${
                        !form.products ? "border-red-500" : "border-gray-300"
                      } text-sm sm:text-base`}
                    >
                      <SelectValue placeholder="Select products" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Products</SelectItem>
                      <SelectItem value="category1">Category 1</SelectItem>
                      <SelectItem value="category2">Category 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Usage Limit */}
                <div className="space-y-2">
                  <Label
                    htmlFor="usage-limit"
                    className="text-sm font-medium text-black sm:text-base"
                  >
                    Usage limit (optional)
                  </Label>
                  <Input
                    id="usage-limit"
                    value={form.limit}
                    onChange={(e) =>
                      setForm({ ...form, limit: e.target.value })
                    }
                    placeholder="e.g. 100"
                    className="h-12 border border-gray-300 text-sm placeholder:text-gray-400 sm:text-base"
                  />
                </div>

                {/* Apply to All Products Toggle */}
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="apply-all"
                    className="text-sm font-medium text-black sm:text-base"
                  >
                    Apply to all products
                  </Label>
                  <Switch
                    id="apply-all"
                    checked={applyToAllProducts}
                    onCheckedChange={setApplyToAllProducts}
                    className="data-[state=checked]:bg-orange-500"
                  />
                </div>

                {/* Validation + Buttons */}
                {(() => {
                  const allRequiredFilled =
                    form.title.trim() &&
                    form.value.trim() &&
                    form.startDate.trim() &&
                    form.endDate.trim() &&
                    form.products &&
                    discountType;

                  return (
                    <div className="flex flex-col justify-end gap-3 pt-2 sm:flex-row sm:gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowCreateCouponModal(false)}
                        className="h-12 w-full rounded-full border-orange-200 bg-orange-50/50 text-sm font-medium text-orange-600 hover:bg-orange-50 sm:h-[46px] sm:w-[112px] sm:text-base"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={!allRequiredFilled}
                        className={`h-12 w-full rounded-full text-sm font-medium sm:h-[46px] sm:w-[112px] sm:text-base transition-colors ${
                          allRequiredFilled
                            ? "bg-orange-500 text-white hover:bg-orange-600"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Send Offer
                      </Button>
                    </div>
                  );
                })()}
              </form>
            </div>
          </div>
        )}

        {/* View Insights Modal */}
        {showInsightsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl bg-stone-50 p-4 font-sans shadow-lg sm:p-8">
              {/* Close button */}
              <button
                onClick={() => setShowInsightsModal(false)}
                className="absolute right-3 top-3 text-xl text-gray-500 hover:text-gray-800 sm:right-4 sm:top-4 sm:text-2xl"
              >
                ✕
              </button>

              {/* Header */}
              <h1 className="mb-4 text-xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">
                Overview
              </h1>

              {/* Metrics Grid */}
              <div className="mb-4 grid grid-cols-2 gap-3 sm:mb-8 sm:grid-cols-4 sm:gap-6">
                <div className="rounded-xl bg-white p-3 shadow-sm sm:p-6">
                  <div className="mb-1 text-xs text-gray-600 sm:mb-2 sm:text-sm">
                    Views
                  </div>
                  <div className="text-lg font-bold text-gray-900 sm:text-3xl">
                    1,200
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-sm sm:p-6">
                  <div className="mb-1 text-xs text-gray-600 sm:mb-2 sm:text-sm">
                    Clicks
                  </div>
                  <div className="text-lg font-bold text-gray-900 sm:text-3xl">
                    174
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-sm sm:p-6">
                  <div className="mb-1 text-xs text-gray-600 sm:mb-2 sm:text-sm">
                    Add to Cart
                  </div>
                  <div className="text-lg font-bold text-gray-900 sm:text-3xl">
                    09
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 shadow-sm sm:p-6">
                  <div className="mb-1 text-xs text-gray-600 sm:mb-2 sm:text-sm">
                    Purchases
                  </div>
                  <div className="text-lg font-bold text-gray-900 sm:text-3xl">
                    01
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className="mb-4 flex flex-1 flex-col rounded-xl bg-white p-3 shadow-sm sm:mb-6 sm:p-6">
                <div className="mb-3 flex flex-col sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="mb-2 text-base font-bold text-gray-900 sm:mb-0 sm:text-xl">
                    View Over Time
                  </h2>
                  <div className="relative w-full sm:w-auto">
                    <select className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-2 pr-8 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 sm:w-auto sm:px-4">
                      <option>January</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                {/* Chart Container */}
                <div className="min-h-[200px] w-full flex-1 sm:min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartData}
                      margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#f4a58a"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#f4a58a"
                            stopOpacity={0.1}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#9ca3af" }}
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#9ca3af" }}
                        domain={[0, 100]}
                        ticks={[20, 40, 60, 80, 100]}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#f4a58a"
                        strokeWidth={0}
                        fill="url(#colorGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:gap-4">
                <button
                  onClick={() => setShowInsightsModal(false)}
                  className="w-full rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-200 sm:flex-1 sm:py-4"
                >
                  Go Back
                </button>
                <button
                  onClick={() => {
                    setShowInsightsModal(false);
                    setShowUpgradePlanModal(true);
                  }}
                  className="w-full rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600 sm:flex-1 sm:py-4"
                >
                  Boost Ad
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contact Form Modal */}
        {showContactFormModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-8 shadow-lg">
              {/* Close Button */}
              <button
                onClick={() => setShowContactFormModal(false)}
                className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
              >
                ✕
              </button>

              {/* Header */}
              <div className="mb-8">
                <h1 className="mb-4 text-3xl font-bold text-black">
                  Contact Us
                </h1>
                <p className="text-base text-gray-600">
                  Whether it's about your order, a product, or selling on
                  Soukloop — we're just a message away.
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();

                  // Show success popup
                  setShowSuccessPopup(true);

                  // Close this contact form (if it's inside a modal or section)
                  setShowContactFormModal(false);

                  // Reset form fields
                  setContactForm({
                    name: "",
                    email: "",
                    category: "",
                    message: "",
                    acceptTerms: false,
                  });
                }}
              >
                {/* Name Field */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-black">
                    Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter Your Name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    className="h-12 border-gray-300 bg-white placeholder:text-gray-400"
                    required
                  />
                </div>

                {/* Email Field */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-black">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="Enter Your Email"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    className="h-12 border-gray-300 bg-white placeholder:text-gray-400"
                    required
                  />
                </div>

                {/* Category Field */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-black">
                    Issue Category
                  </label>
                  <Select
                    value={contactForm.category}
                    onValueChange={(value) =>
                      setContactForm({ ...contactForm, category: value })
                    }
                  >
                    <SelectTrigger className="h-12 border-gray-300 bg-white text-gray-400">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="order">Order Issue</SelectItem>
                      <SelectItem value="product">Product Question</SelectItem>
                      <SelectItem value="selling">
                        Selling on Soukloop
                      </SelectItem>
                      <SelectItem value="technical">
                        Technical Support
                      </SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message Field */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-medium text-black">
                    Message
                  </label>
                  <Textarea
                    placeholder="Type your message..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({
                        ...contactForm,
                        message: e.target.value,
                      })
                    }
                    className="min-h-[120px] resize-none border-gray-300 bg-white placeholder:text-gray-400"
                  />
                </div>

                {/* Terms Checkbox */}
                <div className="mb-6 flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    checked={contactForm.acceptTerms}
                    onCheckedChange={(checked) =>
                      setContactForm({
                        ...contactForm,
                        acceptTerms: checked as boolean,
                      })
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm leading-relaxed text-gray-700"
                  >
                    I accept the{" "}
                    <a
                      href="#"
                      className="text-orange-500 underline hover:text-orange-600"
                    >
                      Terms of Use
                    </a>{" "}
                    &{" "}
                    <a
                      href="#"
                      className="text-orange-500 underline hover:text-orange-600"
                    >
                      Privacy Policy
                    </a>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="h-[48px] w-[180px] rounded-full bg-orange-500 text-base font-medium text-white hover:bg-orange-600"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Setup Store Modal */}
        {showSetupStoreModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-8 shadow-lg">
              {/* Close button */}
              <button
                onClick={() => setShowSetupStoreModal(false)}
                className="absolute right-6 top-6 text-2xl text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              {/* Title */}
              <h1 className="mb-4 text-3xl font-bold text-gray-900">
                How to set up your Soukloop store
              </h1>
              <p className="mb-8 text-gray-600">
                Setting up your store is the first step to reaching millions of
                potential customers. Follow these steps to get started:
              </p>

              {/* Steps */}
              <div className="space-y-8">
                {[
                  {
                    step: "Step 1: Create your account",
                    desc: "If you don't already have a ShopSpot account, you'll need to create one. Go to the ShopSpot homepage and click Sign Up in the top right corner. Follow the prompts to enter your email address, create a password, and provide your basic information.",
                  },
                  {
                    step: "Step 2: Choose your store name",
                    desc: "Your store name is how customers will identify your shop. Choose a name that is memorable, relevant to your products, and not already in use by another seller. You can check the availability of your desired store name during the setup process.",
                  },
                  {
                    step: "Step 3: Set up your payment information",
                    desc: "To receive payments for your sales, you'll need to provide your payment information. This typically includes your bank account details and any other required financial information. ShopSpot uses secure payment processing to ensure the safety of your transactions.",
                  },
                  {
                    step: "Step 4: Add your products",
                    desc: "Once your account and payment information are set up, you can start adding your products. For each product, you'll need to provide a title, description, price, and high-quality images. Be sure to categorize your products appropriately to make them easy for customers to find.",
                  },
                  {
                    step: "Step 5: Set up your shipping options",
                    desc: "Determine your shipping costs and methods. You can offer free shipping, charge a flat rate, or calculate shipping costs based on the customer's location and the weight of the items. Clearly communicate your shipping policies to avoid any confusion.",
                  },
                  {
                    step: "Step 6: Customize your store",
                    desc: "Personalize your store by adding a banner image, a store logo, and a brief 'About Us' section. This helps create a unique brand identity and builds trust with your customers.",
                  },
                  {
                    step: "Step 7: Launch your store",
                    desc: "After completing all the previous steps, you're ready to launch your store. Review all your information to ensure accuracy, and then click the 'Launch Store' button. Your store will now be visible to customers on ShopSpot.",
                  },
                  {
                    step: "Step 8: Promote your store",
                    desc: "To attract customers, promote your store through social media, email marketing, and other channels. Consider running promotions or offering discounts to encourage initial sales.",
                  },
                  {
                    step: "Step 9: Manage your store",
                    desc: "Regularly update your product listings, respond to customer inquiries promptly, and fulfill orders efficiently. Monitor your sales and customer feedback to identify areas for improvement.",
                  },
                  {
                    step: "Step 10: Stay informed",
                    desc: "Keep up-to-date with ShopSpot's policies, features, and best practices. This will help you optimize your store's performance and provide the best possible experience for your customers.",
                  },
                ].map((item, idx) => (
                  <div key={idx}>
                    <h2 className="mb-2 text-xl font-bold text-gray-900">
                      {item.step}
                    </h2>
                    <p className="text-gray-700">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Feedback Section */}
              <div className="mt-12 border-t pt-8">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Was this helpful?
                </h3>
                <div className="mb-6 flex items-center gap-4">
                  <button className="flex items-center gap-2 text-gray-600 hover:text-orange-500">
                    👍 <span>123</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 hover:text-red-500">
                    👎 <span>45</span>
                  </button>
                </div>
                <button
                  className="rounded-full bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
                  onClick={() => {
                    setShowSetupStoreModal(false);
                    setCurrentView("liveChat");
                  }}
                >
                  Still need help?
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Live Chat Modal */}
        {showLiveChatModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl bg-white shadow-lg">
              {/* Close button */}
              <button
                onClick={() => setShowLiveChatModal(false)}
                className="absolute right-4 top-4 text-2xl text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>

              {/* Ticket Header */}
              <div className="border-b p-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Ticket #12345
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Submitted by Alex Bennett on July 15, 2024
                </p>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 space-y-6 overflow-y-auto px-6 pt-6">
                {/* First Message - Agent Welcome */}
                <div className="flex items-start justify-end gap-4">
                  <div className="max-w-lg rounded-2xl bg-orange-500 px-6 py-4 text-white">
                    <p className="text-sm leading-relaxed">
                      How may I help you?
                    </p>
                  </div>
                  <img
                    src="/images/agent-avatar-chat.png"
                    alt="Agent"
                    className="size-10 shrink-0 rounded-full"
                  />
                </div>

                {/* User Messages */}
                <div className="flex items-start gap-4">
                  <img
                    src="/images/user-avatar-chat.png"
                    alt="User"
                    className="size-10 shrink-0 rounded-full"
                  />
                  <div className="space-y-3">
                    <div className="max-w-lg rounded-2xl bg-gray-100 px-6 py-4">
                      <p className="text-sm leading-relaxed text-gray-900">
                        There's an issue with my product listing not showing
                        correctly. Kindly look into it and advise. Thanks!
                      </p>
                    </div>
                    <div className="max-w-lg rounded-2xl bg-gray-100 px-6 py-4">
                      <p className="text-sm leading-relaxed text-gray-900">
                        I need assistance with it.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Agent Response Messages */}
                <div className="flex items-start justify-end gap-4">
                  <div className="flex flex-col items-end space-y-3">
                    <div className="max-w-lg rounded-2xl bg-orange-500 px-6 py-4 text-white">
                      <p className="text-sm leading-relaxed">
                        Sure, give us two minutes 😊
                      </p>
                    </div>
                    <div className="max-w-lg rounded-2xl bg-orange-500 px-6 py-4 text-white">
                      <p className="text-sm leading-relaxed">
                        We will get back to you.
                      </p>
                    </div>
                  </div>
                  <img
                    src="/images/agent-avatar-chat.png"
                    alt="Agent"
                    className="size-10 shrink-0 rounded-full"
                  />
                </div>
              </div>

              {/* Message Input Area */}
              <div className="flex items-center gap-3 border-t p-4">
                <button className="shrink-0">
                  <img
                    src="/images/paperclip-icon.png"
                    alt="Attach"
                    className="size-5"
                  />
                </button>
                <input
                  type="text"
                  placeholder="Type a message"
                  className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="shrink-0">
                  <img
                    src="/images/send-icon.png"
                    alt="Send"
                    className="size-5"
                  />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* shipping setting model */}
        {showShippingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            {/* SHIPPING SETTINGS POPUP */}
            {!showDeliveryService && (
              <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl bg-white shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b p-4 sm:p-6">
                  <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
                    Order 1 of 1 – Delivery Info
                  </h2>
                  <button
                    onClick={() => setShowShippingModal(false)}
                    className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-gray-100"
                  >
                    ✕
                  </button>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 sm:flex-row sm:gap-8">
                  {/* Left Column */}
                  <div className="flex-1 space-y-5">
                    {/* Shipping From */}
                    <div>
                      <div className="mb-2 flex flex-col sm:flex-row sm:items-center sm:gap-3">
                        <span className="font-medium text-gray-900">
                          Shipping from 420 Birmingham Block A Sec
                        </span>
                        <button className="mt-2 h-8 rounded-full border bg-transparent px-4 text-sm sm:mt-0">
                          Edit
                        </button>
                      </div>
                      <p className="text-sm text-gray-600">
                        This is when your package will be handed over to the
                        carrier.
                      </p>
                    </div>

                    {/* Apply to All */}
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="size-4 text-orange-500"
                        defaultChecked
                      />
                      <span className="font-medium text-gray-900">
                        Apply date to all
                      </span>
                    </label>

                    {/* Shipping Date */}
                    <div className="space-y-2">
                      <label className="font-medium text-gray-900">
                        Shipping Date
                      </label>
                      <select
                        value={shippingDate}
                        onChange={(e) => setShippingDate(e.target.value)}
                        className={`h-12 w-full rounded-lg ${
                          !shippingDate
                            ? "border border-red-500"
                            : "border border-gray-200"
                        }`}
                      >
                        <option value="">Select Date</option>
                        <option>August 1, 2025</option>
                        <option>August 2, 2025</option>
                        <option>August 3, 2025</option>
                      </select>
                    </div>

                    {/* Package Type */}
                    <div className="space-y-2">
                      <label className="font-medium text-gray-900">
                        Package Type
                      </label>
                      <select
                        value={packageType}
                        onChange={(e) => setPackageType(e.target.value)}
                        className={`h-12 w-full rounded-lg ${
                          !packageType
                            ? "border border-red-500"
                            : "border border-gray-200"
                        }`}
                      >
                        <option value="">Select Type</option>
                        <option>Thin Envelope</option>
                        <option>Thick Envelope</option>
                        <option>Small Box</option>
                        <option>Medium Box</option>
                      </select>
                    </div>

                    {/* Package Weight */}
                    <div className="space-y-2">
                      <label className="font-medium text-gray-900">
                        Package weight
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <div className="flex flex-1 items-center gap-2">
                          <input
                            type="number"
                            placeholder="00"
                            value={weightLb}
                            onChange={(e) => setWeightLb(e.target.value)}
                            className={`h-12 w-full rounded-lg text-center ${
                              !weightLb
                                ? "border border-red-500"
                                : "border border-gray-200"
                            }`}
                          />
                          <span className="text-gray-600">lb</span>
                        </div>
                        <div className="flex flex-1 items-center gap-2">
                          <input
                            type="number"
                            placeholder="00"
                            value={weightOz}
                            onChange={(e) => setWeightOz(e.target.value)}
                            className={`h-12 w-full rounded-lg text-center ${
                              !weightOz
                                ? "border border-red-500"
                                : "border border-gray-200"
                            }`}
                          />
                          <span className="text-gray-600">oz</span>
                        </div>
                      </div>
                    </div>

                    {/* Dimensions */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {[
                        { name: "Length", value: length, setter: setLength },
                        { name: "Width", value: width, setter: setWidth },
                        { name: "Height", value: height, setter: setHeight },
                      ].map((dim) => (
                        <div key={dim.name}>
                          <label className="font-medium text-gray-900">
                            {dim.name}
                          </label>
                          <div className="flex items-center">
                            <input
                              type="number"
                              placeholder="00"
                              value={dim.value}
                              onChange={(e) => dim.setter(e.target.value)}
                              className={`h-12 w-full rounded-lg text-center ${
                                !dim.value
                                  ? "border border-red-500"
                                  : "border border-gray-200"
                              }`}
                            />
                            <span className="ml-2 text-gray-600">in</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="w-full space-y-6 sm:w-80">
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Note to buyer
                      </h3>
                      <textarea
                        placeholder="Write Note"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className={`h-20 w-full resize-none rounded-lg p-2 ${
                          !note.trim()
                            ? "border border-red-500"
                            : "border border-gray-200"
                        }`}
                      ></textarea>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="mb-4 flex gap-3">
                        <img
                          src="/images/leather-bag.png"
                          className="size-16 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">
                            Premium Leather Bag
                          </h4>
                          <p className="text-sm text-gray-600">Quantity: 2</p>
                          <p className="text-sm text-gray-600">
                            Size: Small kid clothing size
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">
                        Ordered Jul 30, 2025
                      </p>
                      <p className="text-sm text-gray-600">
                        Standard Shipping ($0.00)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                {(() => {
                  const allFilled =
                    shippingDate &&
                    packageType &&
                    weightLb &&
                    weightOz &&
                    length &&
                    width &&
                    height &&
                    note.trim();

                  return (
                    <div className="flex flex-col justify-end gap-3 border-t p-4 sm:flex-row sm:p-6">
                      <button
                        onClick={() => setShowShippingModal(false)}
                        className="rounded-full border border-orange-500 px-6 py-2 text-orange-500 hover:bg-orange-50"
                      >
                        Cancel
                      </button>
                      <button
                        disabled={!allFilled}
                        onClick={() => setShowDeliveryService(true)}
                        className={`rounded-full px-6 py-2 text-white ${
                          allFilled
                            ? "bg-orange-500 hover:bg-orange-600"
                            : "bg-gray-300 cursor-not-allowed"
                        }`}
                      >
                        Select Delivery Service
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* DELIVERY SERVICE POPUP */}
            {showDeliveryService && (
              <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
                <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b p-4 sm:p-6">
                    <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
                      Delivery Service
                    </h2>
                    <button
                      onClick={() => setShowDeliveryService(false)}
                      className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-gray-100"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Content */}
                  <div className="overflow-y-auto p-4 sm:p-8">
                    {/* Service Tabs */}
                    <div className="mb-4 flex flex-wrap gap-2 sm:mb-6">
                      <button
                        onClick={() => setActiveTab("USPS")}
                        className={`rounded-full px-4 py-1 font-medium transition-colors ${
                          activeTab === "USPS"
                            ? "bg-orange-500 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        USPS
                      </button>
                      <button
                        onClick={() => setActiveTab("UPS")}
                        className={`rounded-full px-4 py-1 font-medium transition-colors ${
                          activeTab === "UPS"
                            ? "bg-orange-500 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        UPS
                      </button>
                    </div>

                    {/* Service Options */}
                    <div className="space-y-3">
                      {/* USPS Ground Advantage */}
                      <div className="rounded-lg border bg-white p-4">
                        <div className="mb-3 flex flex-col sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping-service"
                              value="ground-advantage"
                              checked={selectedService === "ground-advantage"}
                              onChange={(e) =>
                                setSelectedService(e.target.value)
                              }
                              className="size-4 border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            <span className="font-medium text-gray-900">
                              USPS Ground Advantage
                            </span>
                          </div>
                          <div className="mt-2 text-left sm:mt-0 sm:text-right">
                            <div className="text-lg font-bold text-gray-900 sm:text-2xl">
                              $8.24
                            </div>
                            <div className="text-sm text-gray-500 line-through">
                              $16.65
                            </div>
                            <div className="text-sm text-gray-600">
                              with cubic pricing discount
                            </div>
                          </div>
                        </div>
                        <ul className="ml-7 space-y-1 text-sm text-gray-600">
                          <li>
                            • Slowest Estimated delivery Jul 30 – Aug 2{" "}
                            <span className="text-orange-500">
                              (Buyer expects Jul 30 – Aug 1)
                            </span>
                          </li>
                          <li>
                            • Includes insurance up to $100.00 • Free tracking
                          </li>
                        </ul>
                      </div>

                      {/* USPS Priority Mail */}
                      <div className="rounded-lg border p-4">
                        <div className="mb-3 flex flex-col sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping-service"
                              value="priority-mail"
                              checked={selectedService === "priority-mail"}
                              onChange={(e) =>
                                setSelectedService(e.target.value)
                              }
                              className="size-4 border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            <span className="font-medium text-gray-900">
                              USPS Priority Mail
                            </span>
                          </div>
                          <div className="mt-2 text-left sm:mt-0 sm:text-right">
                            <div className="text-lg font-bold text-gray-900 sm:text-2xl">
                              $12.27
                            </div>
                            <div className="text-sm text-gray-500 line-through">
                              $16.65
                            </div>
                            <div className="text-sm text-gray-600">
                              (26% off retail)
                            </div>
                          </div>
                        </div>
                        <ul className="ml-7 space-y-1 text-sm text-gray-600">
                          <li>• Faster Estimated delivery Jul 30 – Jul 31</li>
                          <li>
                            • Includes insurance up to $100.00 • Free tracking
                          </li>
                        </ul>
                      </div>

                      {/* USPS Priority Mail Express */}
                      <div className="rounded-lg border p-4">
                        <div className="mb-3 flex flex-col sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping-service"
                              value="priority-express"
                              checked={selectedService === "priority-express"}
                              onChange={(e) =>
                                setSelectedService(e.target.value)
                              }
                              className="size-4 border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            <span className="font-medium text-gray-900">
                              USPS Priority Mail Express
                            </span>
                          </div>
                          <div className="mt-2 text-left sm:mt-0 sm:text-right">
                            <div className="text-lg font-bold text-gray-900 sm:text-2xl">
                              $55.90
                            </div>
                            <div className="text-sm text-gray-500 line-through">
                              $65.00
                            </div>
                            <div className="text-sm text-gray-600">
                              (14% off retail)
                            </div>
                          </div>
                        </div>
                        <ul className="ml-7 space-y-1 text-sm text-gray-600">
                          <li>• Fastest Estimated delivery Jul 30 – Jul 31</li>
                          <li>
                            • Includes insurance up to $100.00 • Free tracking
                          </li>
                        </ul>
                      </div>

                      {/* USPS Media Mail */}
                      <div className="rounded-lg border p-4">
                        <div className="mb-3 flex flex-col sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="shipping-service"
                              value="media-mail"
                              checked={selectedService === "media-mail"}
                              onChange={(e) =>
                                setSelectedService(e.target.value)
                              }
                              className="size-4 border-gray-300 text-orange-500 focus:ring-orange-500"
                            />
                            <span className="font-medium text-gray-900">
                              USPS Media Mail
                            </span>
                          </div>
                          <div className="mt-2 text-left sm:mt-0 sm:text-right">
                            <div className="text-lg font-bold text-gray-900 sm:text-2xl">
                              $5.22
                            </div>
                          </div>
                        </div>
                        <ul className="ml-7 space-y-1 text-sm text-gray-600">
                          <li>
                            • Slowest Estimated delivery Jul 30 – Aug 2 (Buyer
                            expects Jul 30 – Aug 1)
                          </li>
                          <li>• Insurance not included • Free tracking</li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 border-t pt-4 sm:mt-8 sm:pt-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="mb-1 font-semibold text-gray-900 sm:mb-2">
                            Save as Preset
                          </h3>
                          <p className="text-sm text-gray-600">
                            Save this configuration as a preset for future
                            orders
                          </p>
                        </div>

                        {/* ✅ Toggle Button */}
                        <button
                          onClick={() => setSaveAsPreset(!saveAsPreset)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                            saveAsPreset ? "bg-orange-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                              saveAsPreset ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col justify-end gap-3 border-t p-4 sm:flex-row sm:p-6">
                    <button
                      onClick={() => setShowDeliveryService(false)}
                      className="rounded-full border border-orange-500 px-6 py-2 text-orange-500 hover:bg-orange-50"
                    >
                      Cancel
                    </button>
                    <button className="rounded-full bg-orange-500 px-6 py-2 text-white hover:bg-orange-600">
                      Review
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Seller Account Status Modal */}
        {showStatusModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-[644px] overflow-y-auto rounded-2xl bg-gray-50 p-6 shadow-lg sm:p-12 sm:pt-[22px]">
              {/* Header */}
              <h1 className="mb-6 text-2xl font-bold text-black sm:mb-8 sm:text-4xl">
                Seller Account Status
              </h1>

              {/* Title Field */}
              <div className="mb-6 sm:mb-8">
                <label className="mb-2 block text-base font-medium text-black sm:mb-3 sm:text-lg">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Christmas Holidays"
                  className={`h-12 w-full rounded-xl border ${
                    title.trim() === "" ? "border-red-500" : "border-gray-200"
                  } bg-white px-4 text-gray-600 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:h-14`}
                />
              </div>

              {/* Date Fields */}
              <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:gap-6">
                <div className="flex-1">
                  <label className="mb-2 block text-base font-medium text-black sm:mb-3 sm:text-lg">
                    Start date
                  </label>
                  <input
                    type="text"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    placeholder="MM/DD/YYYY"
                    className={`h-12 w-full rounded-xl border ${
                      startDate.trim() === ""
                        ? "border-red-500"
                        : "border-gray-200"
                    } bg-white px-4 text-gray-600 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:h-14`}
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-2 block text-base font-medium text-black sm:mb-3 sm:text-lg">
                    End date
                  </label>
                  <input
                    type="text"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    placeholder="MM/DD/YYYY"
                    className={`h-12 w-full rounded-xl border ${
                      endDate.trim() === ""
                        ? "border-red-500"
                        : "border-gray-200"
                    } bg-white px-4 text-gray-600 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:h-14`}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col justify-end gap-3 sm:flex-row sm:gap-4">
                <button
                  onClick={handleCancel}
                  className="h-11 w-full rounded-[50px] bg-gray-100 font-medium text-orange-500 transition-colors hover:bg-gray-200 sm:h-12 sm:w-[125px]"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!title.trim() || !startDate.trim() || !endDate.trim()) {
                      // ❌ Highlight errors
                      alert(
                        "Please fill in all required fields before confirming."
                      );
                      return;
                    }
                    handleConfirm();
                  }}
                  className={`h-11 w-full rounded-[50px] font-medium text-white transition-colors sm:h-12 sm:w-[125px] ${
                    !title.trim() || !startDate.trim() || !endDate.trim()
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-orange-500 hover:bg-orange-600"
                  }`}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Logout Modal */}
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
        {/* withdrawal pop-ups model */}
        {withdrawalModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-4 sm:p-8 relative w-full max-w-md sm:max-w-lg max-h-[90vh] overflow-y-auto">
              {/* Close button */}
              <button
                onClick={() => setWithdrawalModal(null)}
                className="absolute top-4 sm:top-6 right-4 sm:right-6 hover:opacity-80 transition-opacity"
              >
                <img
                  src={
                    withdrawalModal === "failed"
                      ? "/icons/close-icon.png"
                      : "/icons/close-icon-new.png"
                  }
                  alt="Close"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                />
              </button>

              <div className="flex flex-col items-center text-center mt-4">
                {/* Icon */}
                <div className="mb-6 sm:mb-8">
                  {withdrawalModal === "confirm" && (
                    <img
                      src="/icons/download-icon.png"
                      alt="Confirm"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                  )}
                  {withdrawalModal === "success" && (
                    <img
                      src="/icons/checkmark-icon.png"
                      alt="Success"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                  )}
                  {withdrawalModal === "failed" && (
                    <img
                      src="/icons/warning-icon.png"
                      alt="Failed"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                  )}
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-4xl font-bold text-black mb-4 sm:mb-6">
                  {withdrawalModal === "confirm" && "Confirm Withdrawal"}
                  {withdrawalModal === "success" && "Thank You"}
                  {withdrawalModal === "failed" && "Withdrawal Failed!"}
                </h2>

                {/* Description */}
                {withdrawalModal === "confirm" && (
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8 px-2 sm:px-4">
                    You're withdrawing <b>$500.00</b> to your Bank of America
                    account ending in 1234. Processing takes 1–3 business days.
                    Proceed?
                  </p>
                )}

                {withdrawalModal === "success" && (
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 sm:mb-12 px-2 sm:px-4">
                    Payment successful! Please check your email for
                    confirmation. You're all set to enjoy the experience!
                  </p>
                )}

                {withdrawalModal === "failed" && (
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8 sm:mb-12 px-2 sm:px-4">
                    Something went wrong. Please check your details and try
                    again.
                  </p>
                )}

                {/* Buttons */}
                {withdrawalModal === "confirm" && (
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full px-2 sm:px-4">
                    <button
                      onClick={() => setWithdrawalModal(null)}
                      className="flex-1 sm:h-14 bg-gray-100 text-orange-600 font-semibold rounded-full hover:bg-gray-200 transition-colors text-base sm:text-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => setWithdrawalModal("success")} // or "failed"
                      className="flex-1 h-12 sm:h-14 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition-colors text-base sm:text-lg"
                    >
                      Withdraw
                    </button>
                  </div>
                )}

                {withdrawalModal === "success" && (
                  <div className="w-full flex justify-center px-2 sm:px-0">
                    <button
                      onClick={() => setWithdrawalModal(null)}
                      className="w-full sm:w-[436px] h-12 sm:h-14 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition-colors text-base sm:text-lg"
                    >
                      Done
                    </button>
                  </div>
                )}

                {withdrawalModal === "failed" && (
                  <div className="w-full flex justify-center px-2 sm:px-0">
                    <button
                      onClick={() => setWithdrawalModal("confirm")}
                      className="w-full sm:w-[436px] h-12 sm:h-14 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition-colors text-base sm:text-lg"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
