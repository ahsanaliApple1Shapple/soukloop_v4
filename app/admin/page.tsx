"use client";

import { useState, useEffect } from "react";
import {
  useOrders,
  useVendorOrders,
  useOrderStatusHelpers,
} from "@/src/hooks/useOrders";
import { useProducts } from "@/src/hooks/useProducts";
import { useVendor } from "@/src/hooks/useVendor";

import {
  LogOut,
  X,
  Search,
  Filter,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Bell,
  ChevronDown,
  Check,
  Plus,
  Menu,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit2 } from "lucide-react";

export default function AdminDashboard() {
  type Ticket = {
    id: string;
    userSeller?: string;
    subject?: string;
    createdOn?: string;
    lastUpdated?: string;
    assignedTo?: string;
    status?: string;
    statusColor?: string;
  };
  type User = { id: number; name: string; email: string };
  type Seller = {
    id: number;
    name: string;
    email: string;
    storeName: string;
    submittedOn: string;
    status: string;
  };
  type Product = {
    id: number;
    thumbnail: string;
    productName: string;
    sellerName: string;
    category: string;
    submittedOn: string;
    status: string;
  };

  // Backend data hooks - moved to top to avoid hoisting issues
  const {
    data: orders,
    isLoading: isLoadingOrders,
    error: ordersError,
  } = useOrders();
  const {
    data: vendorOrders,
    isLoading: isLoadingVendorOrders,
    error: vendorOrdersError,
  } = useVendorOrders();
  const {
    data: products,
    isLoading: isLoadingProducts,
    error: productsError,
  } = useProducts();
  const {
    vendorProfile,
    myProducts,
    myOrders,
    isLoadingProfile,
    isAnyLoading: isLoadingVendor,
  } = useVendor();

  // Order status helpers for analytics
  const {
    getTotalOrders,
    getPendingOrders,
    getFulfilledOrders,
    getTotalSpent,
    getRecentOrders,
  } = useOrderStatusHelpers();

  // Loading state for the entire dashboard
  const isLoading =
    isLoadingOrders ||
    isLoadingVendorOrders ||
    isLoadingProducts ||
    isLoadingVendor;

  const [showTicketDetail, setShowTicketDetail] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showTaskAssignedModal, setShowTaskAssignedModal] = useState(false);
  const [showReplyInterface, setShowReplyInterface] = useState(false);
  const [showHelpLineModal, setShowHelpLineModal] = useState(false);
  const [activeTab, setActiveTab] = useState("Sales");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState("Dashboard");
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [showSellerDetails, setShowSellerDetails] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [showProductDetails, setShowProductDetails] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showReportedItemDetails, setShowReportedItemDetails] = useState(false);
  const [showReportedItemApprovalModal, setShowReportedItemApprovalModal] =
    useState(false);
  const [showReportedItemRejectionModal, setShowReportedItemRejectionModal] =
    useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showCategorySaveSuccess, setShowCategorySaveSuccess] = useState(false);
  const [showBannerEditModal, setShowBannerEditModal] = useState(false);
  const [transactionDropdownOpen, setTransactionDropdownOpen] = useState<
    string | null
  >(null);
  const [payoutDropdownOpen, setPayoutDropdownOpen] = useState<string | null>(
    null
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  //for create banner
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    image: null as File | null,
  });

  const [errors, setErrors] = useState({
    title: false,
    description: false,
    startDate: false,
    endDate: false,
    image: false,
  });

  const validate = () => {
    const newErrors = {
      title: form.title.trim() === "",
      description: form.description.trim() === "",
      startDate: form.startDate.trim() === "",
      endDate: form.endDate.trim() === "",
      image: !form.image,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).includes(true);
  };

  const handleSave = () => {
    if (!validate()) return; // ❌ Stops save if any field empty
    setShowBannerEditModal(false);
  };

  //for categories modal
  const [formDataCategories, setFormDataCategories] = useState({
    banner: "",
    name: "",
    description: "",
    parent: "",
    status: "",
    existing: "",
  });

  // const [errors, setErrors] = useState<Record<string, boolean>>({});

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      } else {
        setSidebarCollapsed(false);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (transactionDropdownOpen) {
        setTransactionDropdownOpen(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [transactionDropdownOpen]);

  const sidebarItems = [
    { icon: "/icons/nav-dashboard.png", label: "Dashboard" },
    { icon: "/icons/nav-group.png", label: "User Management" },
    { icon: "/icons/nav-profile.png", label: "Seller Verification" },
    { icon: "/icons/nav-settings.png", label: "Product Approval/ Moderation" },
    { icon: "/icons/nav-document.png", label: "Reported Items" },
    { icon: "/icons/nav-menu.png", label: "Category Management" },
    { icon: "/icons/nav-settings.png", label: "Banner/Promotions Management" },
    { icon: "/icons/nav-currency.png", label: "Transactions & Payouts" },
    { icon: "/icons/nav-settings.png", label: "System Settings" },
    { label: "Support Tickets", icon: "/icons/nav-communication.png" },
    { label: "Help Line", icon: "/icons/nav-tools.png" },
  ];

  // Dynamic transactions based on orders data
  const transactions = isLoading
    ? []
    : (orders || []).slice(0, 6).map((order, index) => ({
        id: `#${order.id}`,
        user: `User ${String.fromCharCode(65 + index)}`, // A, B, C, D, E, F
        method: "Credit Card", // TODO: Get payment method from order data
        date: (
          <time datetime={order.createdAt} suppressHydrationWarning>
            {new Date(order.createdAt).toLocaleDateString("en-GB")}
          </time>
        ),
        amount: `$${(order.totalCents / 100).toLocaleString()}`,
        status:
          order.status === "PAID"
            ? "Paid"
            : order.status === "PENDING"
            ? "Pending"
            : "Failed",
        color:
          order.status === "PAID"
            ? "bg-green-100 text-green-800"
            : order.status === "PENDING"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-red-100 text-red-800",
      }));

  // ✅ Transactions Pagination
  const [currentTransactionPage, setCurrentTransactionPage] = useState(1);
  const transactionsPerPage = 3;
  const totalTransactionPages = Math.ceil(
    transactions.length / transactionsPerPage
  );
  const paginatedTransactions = transactions.slice(
    (currentTransactionPage - 1) * transactionsPerPage,
    currentTransactionPage * transactionsPerPage
  );

  // ========================
  // 🔹 Payout Requests Data
  // ========================
  // Dynamic payouts based on vendor orders data
  const payouts = isLoading
    ? []
    : (vendorOrders || []).slice(0, 5).map((order, index) => ({
        id: `#${order.id}`,
        seller: `Seller ${String.fromCharCode(65 + index)}`, // A, B, C, D, E
        method: "Credit Card", // TODO: Get payment method from order data
        date: (
          <time datetime={order.createdAt} suppressHydrationWarning>
            {new Date(order.createdAt).toLocaleDateString("en-GB")}
          </time>
        ),
        amount: `$${(order.totalCents / 100).toLocaleString()}`,
        status:
          order.status === "PAID"
            ? "Paid"
            : order.status === "PENDING"
            ? "Pending"
            : "Failed",
        color:
          order.status === "PAID"
            ? "bg-green-100 text-green-800"
            : order.status === "PENDING"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-red-100 text-red-800",
      }));

  // ✅ Payout Pagination
  const [currentPayoutPage, setCurrentPayoutPage] = useState(1);
  const payoutsPerPage = 4;
  const totalPayoutPages = Math.ceil(payouts.length / payoutsPerPage);
  const paginatedPayouts = payouts.slice(
    (currentPayoutPage - 1) * payoutsPerPage,
    currentPayoutPage * payoutsPerPage
  );

  const supporters = [
    {
      id: 1,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-1.png",
    },
    {
      id: 2,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-2.png",
    },
    {
      id: 3,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-3.png",
    },
    {
      id: 4,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-4.png",
    },
    {
      id: 5,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-5.png",
    },
    {
      id: 6,
      name: "Florencio Dorrance",
      team: "Supporter team",
      avatar: "/supporter-6.png",
    },
  ];

  const userData = [
    {
      id: 1,
      name: "Diana Surf",
      email: "Dianasurf112@gmail.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "Active",
      avatar: "/images/profile-woman-1.png",
    },
    {
      id: 2,
      name: "Karen Hut",
      email: "Karenhut@yahoo.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "Suspended",
      avatar: "/images/profile-woman-2.png",
    },
    {
      id: 3,
      name: "Steve Lauda",
      email: "Stevelauda102@gmail.com",
      role: "User",
      lastActive: "12.09.2019",
      status: "In Active",
      avatar: "/images/profile-man-1.png",
    },
    {
      id: 4,
      name: "Diana Surf",
      email: "Dianasurf112@gmail.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "Active",
      avatar: "/images/profile-woman-1.png",
    },
    {
      id: 5,
      name: "Karen Hut",
      email: "Karenhut@yahoo.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "Suspended",
      avatar: "/images/profile-woman-2.png",
    },
    {
      id: 6,
      name: "Steve Lauda",
      email: "Stevelauda102@gmail.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "In Active",
      avatar: "/images/profile-man-1.png",
    },
    {
      id: 7,
      name: "Diana Surf",
      email: "Dianasurf112@gmail.com",
      role: "Seller",
      lastActive: "12.09.2019",
      status: "Active",
      avatar: "/images/profile-woman-1.png",
    },
    {
      id: 8,
      name: "Karen Hut",
      email: "Karenhut@yahoo.com",
      role: "User",
      lastActive: "12.09.2019",
      status: "Suspended",
      avatar: "/images/profile-woman-2.png",
    },
    {
      id: 9,
      name: "Steve Lauda",
      email: "Stevelauda102@gmail.com",
      role: "User",
      lastActive: "12.09.2019",
      status: "In Active",
      avatar: "/images/profile-man-1.png",
    },
  ];
  // 🔹 State
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // 🔹 Filter users by search
  const filteredUsers = userData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  // Dynamic seller data based on vendor API
  const sellerData = isLoading
    ? []
    : (myProducts || []).map((product: any, index: number) => ({
        id: parseInt(product.id) || index + 1, // Convert string to number for compatibility
        name: `Seller ${String.fromCharCode(65 + (index % 3))}`, // A, B, C rotation
        email: `seller${String.fromCharCode(97 + (index % 3))}@example.com`, // a, b, c rotation
        storeName: vendorProfile?.storeName || "Store Name",
        submittedOn: new Date(product.createdAt).toLocaleDateString("en-GB"),
        status: product.isActive ? "Approved" : "Rejected",
      }));

  // 🔹 Filter sellers by search input
  const filteredSellers = sellerData.filter(
    (seller) =>
      seller.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Pagination logic

  const currentSellers = filteredSellers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const supportTickets = [
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Login Issues",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Resolved",
      statusColor: "bg-green-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Login Issues",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Resolved",
      statusColor: "bg-green-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Login Issues",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Resolved",
      statusColor: "bg-green-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Login Issues",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Resolved",
      statusColor: "bg-green-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Payment Inquiry",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team B",
      status: "In Progress",
      statusColor: "bg-orange-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Payment Inquiry",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team B",
      status: "In Progress",
      statusColor: "bg-orange-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Payment Inquiry",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team B",
      status: "In Progress",
      statusColor: "bg-orange-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Payment Inquiry",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team B",
      status: "In Progress",
      statusColor: "bg-orange-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Technical Support",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Open",
      statusColor: "bg-red-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Technical Support",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Open",
      statusColor: "bg-red-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Technical Support",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Open",
      statusColor: "bg-red-500",
    },
    {
      id: "#123456",
      userSeller: "User Name",
      subject: "Technical Support",
      createdOn: "12.09.2019",
      lastUpdated: "14.04.2025",
      assignedTo: "Support Team A",
      status: "Open",
      statusColor: "bg-red-500",
    },
  ];

  // Dynamic product data based on products API
  const productData = isLoading
    ? []
    : (products?.items || []).map((product: any, index: number) => ({
        id: parseInt(product.id) || index + 1, // Convert string to number for compatibility
        thumbnail: "/images/product-handbag.png", // TODO: Get actual product images
        productName: product.title,
        sellerName: `Seller ${String.fromCharCode(65 + (index % 3))}`, // A, B, C rotation
        category: "General", // TODO: Get actual category
        submittedOn: new Date(product.createdAt).toLocaleDateString("en-GB"),
        status: product.isActive ? "Approved" : "Rejected",
      }));

  // ✅ Filter products
  const filteredProducts = productData.filter(
    (product) =>
      product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sellerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const reportedItemsData = [
    {
      id: 1,
      image: "/images/reported-handbag.png",
      name: "Women Bag",
      reporter: "Diana Surf",
      reason: "Inappropriate content",
      date: "12.09.2019",
    },
    {
      id: 2,
      image: "/images/reported-boots.png",
      name: "Men Shoes",
      reporter: "Karen Hut",
      reason: "Fake Seller",
      date: "12.09.2019",
    },
    {
      id: 3,
      image: "/images/reported-toy-car.png",
      name: "Toys for kids",
      reporter: "Steve Lauda",
      reason: "The toy quality was bad",
      date: "12.09.2019",
    },
    {
      id: 4,
      image: "/images/reported-green-handbag.png",
      name: "Women Shoes",
      reporter: "Diana Surf",
      reason: "Product is cheap",
      date: "12.09.2019",
    },
    {
      id: 5,
      image: "/images/reported-cap.png",
      name: "Women caps",
      reporter: "Karen Hut",
      reason: "The quality was bad",
      date: "12.09.2019",
    },
    {
      id: 6,
      image: "/images/reported-green-bag.png",
      name: "Bags for Men",
      reporter: "Steve Lauda",
      reason: "Inappropriate content",
      date: "12.09.2019",
    },
    {
      id: 7,
      image: "/images/reported-bag.png",
      name: "Laptop Bag",
      reporter: "Diana Surf",
      reason: "Fake Seller",
      date: "12.09.2019",
    },
    {
      id: 8,
      image: "/images/reported-headphones.png",
      name: "Headphones",
      reporter: "Karen Hut",
      reason: "Product is cheap",
      date: "12.09.2019",
    },
    {
      id: 9,
      image: "/mac-lipsticks.png",
      name: "Mac Lipsticks",
      reporter: "Steve Lauda",
      reason: "Product is cheap",
      date: "12.09.2019",
    },
  ];
  // ✅ Filter items
  const filteredItems = reportedItemsData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reporter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const currentItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const categories = [
    {
      id: 1,
      icon: "/images/category-electronics.png",
      name: "Electronics",
      subcategories: "Phones, Laptops",
      count: 128,
      status: "Active",
    },
    {
      id: 2,
      name: "Fashion",
      icon: "/images/category-red-cap.png",
      subcategories: "Men, Women, Kids, Footwear",
      count: 198,
      status: "Active",
    },
    {
      id: 3,
      icon: "/images/category-home.png",
      name: "Home & Kitchen",
      subcategories: "Furniture, Decor, Appliances, Tools",
      count: 1120,
      status: "Active",
    },
    {
      id: 4,
      icon: "/images/category-beauty.png",
      name: "Beauty & Personal Care",
      subcategories: "Skincare, Makeup, Haircare",
      count: 860,
      status: "Active",
    },
    {
      id: 5,
      icon: "/images/category-sports.png",
      name: "Sports & Outdoors",
      subcategories: "Fitness, Outdoor Gear, Bicycles",
      count: 740,
      status: "Hidden",
    },
    {
      id: 6,
      icon: "/images/category-books.png",
      name: "Books & Stationery",
      subcategories: "Fiction, Non-fiction, School Supplies",
      count: 1030,
      status: "Active",
    },
    {
      id: 7,
      icon: "/images/category-grocery.png",
      name: "Grocery & Essentials",
      subcategories: "Beverages, Snacks, Cleaning Supplies",
      count: 1500,
      status: "Active",
    },
    {
      id: 8,
      icon: "/images/category-toys.png",
      name: "Toys & Baby Products",
      subcategories: "Toys, Baby Care, Kids Clothing",
      count: 680,
      status: "Hidden",
    },
    {
      id: 9,
      icon: "/images/category-automobile.png",
      name: "Automobile",
      subcategories: "Car Accessories, Bike Accessories",
      count: 230,
      status: "Active",
    },
  ];

  // ✅ Filter categories
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.subcategories.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const currentCategories = filteredCategories.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const banners = [
    {
      id: 1,
      title: "Summer Sale",
      placement: "Hero Section",
      status: "Active",
    },
    { id: 2, title: "Eid Collection", placement: "Homepage", status: "Active" },
    {
      id: 3,
      title: "Flash Deal",
      placement: "Handbags Page",
      status: "Active",
    },
    {
      id: 4,
      title: "Weekend Discount",
      placement: "All Pages",
      status: "Active",
    },
    {
      id: 5,
      title: "Back to School",
      placement: "Hero Section",
      status: "Hidden",
    },
    {
      id: 6,
      title: "Kitchen Essentials",
      placement: "Home & Kitchen",
      status: "Active",
    },
    {
      id: 7,
      title: "Women's Wear",
      placement: "Footer Banner",
      status: "Active",
    },
    {
      id: 8,
      title: "New User Offer",
      placement: "Clothing Page",
      status: "Hidden",
    },
    {
      id: 9,
      title: "Collection Promo",
      placement: "Popup Banner",
      status: "Active",
    },
  ];

  // ✅ Filter banners
  const filteredBanners = banners.filter(
    (banner) =>
      banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      banner.placement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      banner.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Pagination logic
  const currentBanners = filteredBanners.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Dynamic stats cards based on backend data
  const statsCards = [
    {
      title: "Total Users",
      value: isLoading ? "..." : "40,689", // TODO: Replace with actual user count from API
      change: "8.5% Up from yesterday",
      changeType: "positive" as const,
      icon: "/icons/user-icon.png",
      bgColor: "bg-purple-50",
    },
    {
      title: "Total Orders",
      value: isLoading ? "..." : getTotalOrders().toString(),
      change: "1.3% Up from past week",
      changeType: "positive" as const,
      icon: "/icons/box-icon.png",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Revenue This Month",
      value: isLoading ? "..." : `$${(getTotalSpent() / 100).toLocaleString()}`,
      change: "4.3% Down from yesterday",
      changeType: "negative" as const,
      icon: "/icons/chart-icon.png",
      bgColor: "bg-green-50",
    },
    {
      title: "Active Sellers",
      value: isLoading ? "..." : (myProducts?.length || 0).toString(),
      change: "1.8% Up from yesterday",
      changeType: "positive" as const,
      icon: "/icons/cloud-icon.png",
      bgColor: "bg-pink-50",
    },
  ];

  const pendingActions = [
    {
      id: 1,
      title: "Sellers to Verify",
      description: "5 new sellers waiting for verification",
      action: "Review",
      actionColor: "bg-red-500 hover:bg-red-600",
    },
    {
      id: 2,
      title: "Products to Approve",
      description: "12 products pending moderation",
      action: "Approve",
      actionColor: "bg-yellow-500 hover:bg-yellow-600",
    },
    {
      id: 3,
      title: "Reported Items",
      description: "3 new reports submitted",
      action: "Review",
      actionColor: "bg-red-500 hover:bg-red-600",
    },
    {
      id: 4,
      title: "Categories to Confirm",
      description: "1 category edit pending admin review",
      action: "Open",
      actionColor: "bg-teal-500 hover:bg-teal-600",
    },
    {
      id: 5,
      title: "Payout Requests",
      description: "4 payout requests from sellers",
      action: "Payouts",
      actionColor: "bg-teal-600 hover:bg-teal-700",
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Women Tops",
      image: "/images/women-top.png",
      items: "1,076 items",
      date: "12.09.2019 - 12.53 PM",
      amount: "$34,295",
      status: "Sold",
    },
    {
      id: 2,
      name: "Leather Bag",
      image: "/images/leather-bag.png",
      items: "543 items",
      date: "12.09.2019 - 12.53 PM",
      amount: "$34,295",
      status: "Sold",
    },
    {
      id: 3,
      name: "Men Shoes",
      image: "/images/women-top.png",
      items: "271 items",
      date: "12.09.2019 - 12.53 PM",
      amount: "$34,295",
      status: "Sold",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Suspended":
        return "bg-red-100 text-red-800";
      case "In Active":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSellerStatusBadge = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setShowUserProfile(true);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowProductDetails(true);
  };
  const handleToggle = (index: number) => {
    setToggles((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };
  const [toggles, setToggles] = useState([false, false, false]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    terms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      alert("⚠️ Please fill in all fields.");
      return;
    }
    if (!formData.terms) {
      alert("⚠️ You must accept Terms & Privacy Policy.");
      return;
    }

    // 👉 Here you can also call your /api/contact endpoint like before

    alert("✅ Message sent successfully!");
    // onClose(); // 🔥 closes the Help Line modal
  };

  const renderSystemSettings = () => {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs text-gray-600 sm:mb-6 sm:text-sm">
          <span>Admin Dashboard</span>
          <span>{">"}</span>
          <span>System Setting</span>
        </div>

        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
            Customer Setting
          </h1>
          <p className="text-sm text-gray-600 sm:text-base">
            Manage customer accounts, order preferences, communication settings,
            loyalty programs, and privacy settings.
          </p>
        </div>

        {/* Account Management */}
        <div className="mb-6 lg:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6 sm:text-xl">
            Account Management
          </h2>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Enable Customer Accounts
                </h3>
                <p className="text-sm text-gray-600">
                  Enable or disable customer account creation and management.
                </p>
              </div>
              <div className="relative self-start sm:self-auto">
                {/* Hidden Checkbox */}
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={toggles[0]}
                  onChange={() => handleToggle(0)}
                />

                {/* Outer Track */}
                <div
                  className={`h-6 w-12 flex items-center cursor-pointer rounded-full shadow-inner transition-colors ${
                    toggles[0] ? "bg-orange-500" : "bg-gray-300"
                  }`}
                  onClick={() => handleToggle(0)} // Toggle on click
                >
                  {/* Knob */}
                  <div
                    className={`size-6 rounded-full bg-white shadow transition-transform duration-300 ${
                      toggles[0] ? "translate-x-6" : "translate-x-0"
                    }`}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Allow Profile Management
                </h3>
                <p className="text-sm text-gray-600">
                  Allow customers to manage their profiles, including personal
                  information and preferences.
                </p>
              </div>
              <div className="relative self-start sm:self-auto">
                {/* Hidden Checkbox */}
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={toggles[1]}
                  onChange={() => handleToggle(1)}
                />

                {/* Outer Track */}
                <div
                  className={`h-6 w-12 cursor-pointer rounded-full shadow-inner transition-colors flex items-center ${
                    toggles[1] ? "bg-orange-500" : "bg-gray-300"
                  }`}
                  onClick={() => handleToggle(1)} // Toggle on click
                >
                  {/* Knob */}
                  <div
                    className={`size-6 rounded-full bg-white shadow transition-transform duration-300 ${
                      toggles[1] ? "translate-x-6" : "translate-x-0"
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Preferences */}
        <div className="mb-6 lg:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6 sm:text-xl">
            Order Preferences
          </h2>

          <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-medium text-gray-900">
                Default Order Preferences
              </h3>
              <p className="text-sm text-gray-600">
                Set default order preferences for customers, such as shipping
                and payment methods.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="self-start sm:self-auto"
            >
              Edit
            </Button>
          </div>
        </div>

        {/* Communication Settings */}
        <div className="mb-6 lg:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6 sm:text-xl">
            Communication Settings
          </h2>

          <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-medium text-gray-900">
                Notification Preferences
              </h3>
              <p className="text-sm text-gray-600">
                Configure communication settings for customers, including email
                and SMS notifications.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="self-start sm:self-auto"
            >
              Edit
            </Button>
          </div>
        </div>

        {/* Loyalty & Reward Settings */}
        <div className="mb-6 lg:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6 sm:text-xl">
            Loyalty & Reward Settings
          </h2>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Enable Loyalty Programs
                </h3>
                <p className="text-sm text-gray-600">
                  Enable or disable loyalty programs and reward systems for
                  customers.
                </p>
              </div>
              <div className="relative self-start sm:self-auto">
                {/* Hidden Checkbox */}
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={toggles[2]}
                  onChange={() => handleToggle(2)}
                />

                {/* Outer Track */}
                <div
                  className={`h-6 w-12 cursor-pointer rounded-full shadow-inner transition-colors flex items-center ${
                    toggles[2] ? "bg-orange-500" : "bg-gray-300"
                  }`}
                  onClick={() => handleToggle(2)} // Toggle on click
                >
                  {/* Knob */}
                  <div
                    className={`size-6 rounded-full bg-white shadow transition-transform duration-300 ${
                      toggles[2] ? "translate-x-6" : "translate-x-0"
                    }`}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Loyalty Program Settings
                </h3>
                <p className="text-sm text-gray-600">
                  Configure loyalty program settings, such as points
                  accumulation and redemption rules.
                </p>
              </div>
              <button className="self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:self-auto">
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="mb-6 lg:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6 sm:text-xl">
            Privacy & Security
          </h2>

          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Data Privacy Settings
                </h3>
                <p className="text-sm text-gray-600">
                  Manage customer data privacy settings, including data
                  retention and deletion policies.
                </p>
              </div>
              <button className="self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:self-auto">
                Edit
              </button>
            </div>

            <div className="flex flex-col gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-medium text-gray-900">
                  Account Security Settings
                </h3>
                <p className="text-sm text-gray-600">
                  Configure security settings for customer accounts, such as
                  password policies and two-factor authentication.
                </p>
              </div>
              <button className="self-start rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:self-auto">
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // support start
  // ------------------ SUPPORT: DETAIL (kept) ------------------
  // ------------------ SUPPORT: DETAIL (responsive + scroll) ------------------
  const renderTicketDetail = () => (
    <div
      className="p-4 sm:p-6"
      style={{
        maxHeight: "calc(100vh - 180px)",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <div className="mb-6">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          {selectedTicket?.id ?? "Ticket #12345"}
        </h1>
        <p className="text-xs text-gray-500 sm:text-sm">
          Submitted by Alex Bennett on July 15, 2024
        </p>
      </div>

      {/* Meta fields */}
      <div className="space-y-4 sm:space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Status
          </label>
          <div className="h-12 w-full max-w-full rounded-[12px] border border-gray-200 bg-white sm:h-14 md:max-w-[1115px]" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Priority
          </label>
          <div className="h-12 w-full max-w-full rounded-[12px] border border-gray-200 bg-white sm:h-14 md:max-w-[1115px]" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Assigned To
          </label>
          <div className="h-12 w-full max-w-full rounded-[12px] border border-gray-200 bg-white sm:h-14 md:max-w-[1115px]" />
        </div>
      </div>

      {/* Complainer Info */}
      <div className="my-8 w-full max-w-full md:max-w-[904px]">
        <h3 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
          Complainer Info
        </h3>
        <div className="mb-6 border-b border-gray-200" />

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Customer Name
            </label>
            <p className="break-words pb-2 text-gray-900">User_Name</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <p className="break-words pb-2 text-gray-900">Username@gmail.com</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Order_ID
            </label>
            <p className="break-words pb-2 text-gray-900">1029384</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Phone
            </label>
            <p className="break-words pb-2 text-gray-900">+11 - 2233 - 4455</p>
            <div className="border-b border-gray-200" />
          </div>
        </div>
      </div>

      {/* Thread */}
      <div className="my-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
          Message Thread
        </h3>
        <div className="space-y-4 rounded-lg bg-white p-4 sm:p-6">
          <div className="flex items-start justify-end gap-3">
            <div className="flex items-center justify-center whitespace-nowrap rounded-md bg-orange-500 px-3 py-2 text-xs text-white sm:px-4 sm:text-sm">
              How may we help you?
            </div>
            <img
              src="/admin-avatar.png"
              alt="Admin"
              className="size-7 shrink-0 rounded-full sm:size-8"
            />
          </div>

          <div className="flex items-start gap-3">
            <img
              src="/customer-avatar.png"
              alt="Customer"
              className="size-7 shrink-0 rounded-full sm:size-8"
            />
            <div className="max-w-[85%] break-words rounded-md bg-gray-100 px-4 py-3 text-sm text-gray-900 sm:max-w-md">
              I ordered Water Bottle and the product description contains
              misleading information about the materials used.
            </div>
          </div>

          <div className="flex items-start gap-3">
            <img
              src="/customer-avatar.png"
              alt="Customer"
              className="size-7 shrink-0 rounded-full sm:size-8"
            />
            <div className="max-w-[85%] break-words rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-900 sm:max-w-md">
              I need assistance with it.
            </div>
          </div>

          <div className="flex items-start justify-end gap-3">
            <div className="max-w-[85%] break-words rounded-md bg-orange-500 px-3 py-2 text-xs text-white sm:max-w-md sm:px-4 sm:text-sm">
              Sure, give us two minutes 😊
            </div>
            <img
              src="/admin-avatar.png"
              alt="Admin"
              className="size-7 shrink-0 rounded-full sm:size-8"
            />
          </div>

          <div className="flex items-start justify-end gap-3">
            <div className="max-w-[85%] break-words rounded-md bg-orange-500 px-3 py-2 text-xs text-white sm:max-w-md sm:px-4 sm:text-sm">
              We will get back to you.
            </div>
            <img
              src="/admin-avatar.png"
              alt="Admin"
              className="size-7 shrink-0 rounded-full sm:size-8"
            />
          </div>
        </div>
      </div>

      {/* Action Area */}
      <div className="mb-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 sm:text-lg">
          Action Area
        </h3>
        <div className="h-12 w-full max-w-full rounded-lg border border-gray-200 bg-white sm:h-14 md:max-w-[1115px]" />
      </div>

      {/* Footer actions */}
      <div className="flex flex-col justify-end gap-3 sm:flex-row sm:gap-4">
        <button
          onClick={() => {
            setShowTicketDetail(false);
            setSelectedTicket(null);
            setShowReplyInterface(false);
          }}
          className="flex h-12 w-full items-center justify-center rounded-full bg-orange-100 font-medium text-orange-600 transition-colors hover:bg-orange-200 sm:h-14 sm:w-[135px]"
        >
          Go Back
        </button>
        <button
          onClick={() => setShowAssignModal(true)}
          className="flex h-12 w-full items-center justify-center rounded-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:h-14 sm:w-[186px]"
        >
          Assign Complain
        </button>
        <button
          onClick={() => setShowReplyInterface(true)}
          className="flex h-12 w-full items-center justify-center rounded-full bg-gray-100 font-medium text-gray-800 transition-colors hover:bg-gray-200 sm:h-14 sm:w-[186px]"
        >
          Reply
        </button>
      </div>
    </div>
  );

  // ------------------ SUPPORT: LIST (add vertical scroll for table on small) ------------------
  const renderSupportTickets = () => (
    <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div>
          <div className="mb-1 flex items-center text-xs text-gray-500 sm:mb-2 sm:text-sm">
            <span>Admin Dashboard</span>
            <span className="mx-2">›</span>
            <span>Support</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Support Ticket
          </h1>
        </div>
        <button
          onClick={() => {
            setSelectedTicket({ id: "#NEW" });
            setShowTicketDetail(true);
          }}
          className="flex h-8 w-[110px] items-center gap-2 rounded-2xl bg-orange-500 font-medium text-white hover:bg-orange-600 sm:w-[122px]"
        >
          <img src="/plus-icon.png" alt="Plus" className="size-4 ml-4" />
          New
        </button>
      </div>

      <div className="w-full rounded-lg border bg-white shadow-sm">
        {/* horizontal + vertical scroll container */}
        <div
          className="overflow-x-auto"
          style={{
            maxHeight: "calc(100vh - 240px)",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Order ID
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  User/Seller
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Subject
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Created On
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Last Updated
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Assigned To
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Status
                </th>
                <th className="px-4 py-3 text-left font-medium text-gray-700 sm:px-6 sm:py-4">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {supportTickets.map((ticket, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-blue-600 sm:px-6 sm:py-4">
                    {ticket.id}
                  </td>
                  <td className="px-4 py-3 text-gray-900 sm:px-6 sm:py-4">
                    {ticket.userSeller}
                  </td>
                  <td className="px-4 py-3 text-gray-900 sm:px-6 sm:py-4">
                    {ticket.subject}
                  </td>
                  <td className="px-4 py-3 text-gray-600 sm:px-6 sm:py-4">
                    {ticket.createdOn}
                  </td>
                  <td className="px-4 py-3 text-gray-600 sm:px-6 sm:py-4">
                    {ticket.lastUpdated}
                  </td>
                  <td className="px-4 py-3 text-gray-600 sm:px-6 sm:py-4">
                    {ticket.assignedTo}
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">
                    <span
                      className={`inline-flex items-center justify-center text-[10px] font-medium text-white sm:text-xs ${ticket.statusColor}`}
                      style={{
                        width: "93px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="p-1">
                          <MoreVertical className="size-4 text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-[204px] rounded-lg border border-gray-200 bg-white shadow-lg">
                        <DropdownMenuItem
                          className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setShowTicketDetail(true);
                            setShowReplyInterface(true); // open inline composer
                          }}
                        >
                          Reply
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50">
                          Close
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setShowTicketDetail(true);
                          }}
                        >
                          View / Reassign
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ------------------ SUPPORT: INLINE REPLY (small-screen friendly) ------------------
  const renderReplyInterface = () => (
    <div className="p-4 pt-0 sm:p-6">
      <div className="rounded-xl border bg-white p-3 sm:p-5">
        <h4 className="mb-3 text-base font-semibold text-gray-900 sm:text-lg">
          Reply
        </h4>
        <textarea
          rows={5}
          className="w-full resize-y rounded-lg border border-gray-300 p-3 focus:border-transparent focus:ring-2 focus:ring-orange-500 sm:px-4"
          placeholder={`Replying to ${
            selectedTicket?.userSeller || "customer"
          }...`}
        />
        <div className="mt-4 flex flex-col justify-end gap-3 sm:flex-row">
          <button
            className="w-full rounded-full bg-gray-100 px-6 py-3 text-orange-600 hover:bg-gray-200 sm:w-auto"
            onClick={() => setShowReplyInterface(false)}
          >
            Cancel
          </button>
          <button
            className="w-full rounded-full bg-orange-500 px-8 py-3 text-white hover:bg-orange-600 sm:w-auto"
            onClick={() => setShowReplyInterface(false)}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );

  // ------------------ HELP LINE MODAL (responsive + scroll) ------------------
  const renderHelpLineModal = () =>
    !showHelpLineModal ? null : (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
          onClick={() => setShowHelpLineModal(false)}
        />

        <div className="relative flex max-h-[100vh] w-[95vw] max-w-[990px] flex-col overflow-y-auto rounded-2xl bg-white shadow-xl md:flex-row">
          <button
            onClick={() => setShowHelpLineModal(false)}
            className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800 md:right-6 md:top-6"
          >
            <X className="size-4" />
          </button>

          {/* Left: contact form */}
          <form
            onSubmit={handleSubmit}
            className="flex w-full shrink-0 flex-col bg-gray-50 p-6 md:w-[455px] md:p-8"
          >
            <h1 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">
              Help Line
            </h1>
            <p className="mb-6 text-sm text-gray-600 md:mb-8">
              Whether it's about your order, a product, or selling on Soukloop —
              we're just a message away.
            </p>

            <div className="flex-1 space-y-3 md:space-y-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="h-10 w-full rounded-[10px] border border-gray-200 bg-white px-4 py-2 focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="h-10 w-full rounded-[10px] border border-gray-200 bg-white px-4 py-3 focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  placeholder="Type your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  className="h-[140px] w-full resize-none rounded-[10px] border border-gray-200 bg-white px-4 py-3 focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <input
                  type="checkbox"
                  checked={formData.terms}
                  onChange={(e) =>
                    setFormData({ ...formData, terms: e.target.checked })
                  }
                  className="h-4 w-4"
                  required
                />
                <span>
                  I accept the{" "}
                  <span className="cursor-pointer text-orange-500 underline">
                    Terms of Use
                  </span>{" "}
                  &{" "}
                  <span className="cursor-pointer text-orange-500 underline">
                    Privacy Policy
                  </span>
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-full bg-orange-500 font-medium text-white hover:bg-orange-600"
            >
              Submit
            </button>
          </form>

          {/* Right: contact methods */}
          <div className="flex-1 space-y-6 p-6 pt-16 md:p-8 md:pt-20">
            <div className="mx-auto flex w-full items-center gap-4 rounded-lg border border-gray-200 bg-white p-2 md:w-[407px]">
              <img
                src="/call-icon.png"
                alt="Phone"
                className="size-12 shrink-0"
              />
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900 md:text-xl">
                  Phone
                </h3>
                <p className="text-sm text-gray-600 md:text-base">
                  123 Sample St, Sydney NSW 2000
                </p>
                <p className="text-sm text-gray-600 underline md:text-base">
                  AU
                </p>
              </div>
            </div>

            <div className="mx-auto flex w-full items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 md:w-[407px]">
              <img
                src="/tooltip-icon.png"
                alt="Live Chat"
                className="size-12 shrink-0"
              />
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900 md:text-xl">
                  Live Chat
                </h3>
                <p className="text-sm text-gray-600 md:text-base">
                  +1 (555) 000-0000
                </p>
              </div>
            </div>

            <div className="mx-auto flex w-full items-center gap-4 rounded-lg border border-gray-200 bg-white p-6 md:w-[407px]">
              <img
                src="/mail-icon.png"
                alt="Email"
                className="size-12 shrink-0"
              />
              <div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900 md:text-xl">
                  Email
                </h3>
                <p className="text-sm text-gray-600 underline md:text-base">
                  email@example.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  // end here

  const renderSellerVerificationDetails = () => (
    <main className="p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <ChevronRight className="mx-1 size-3.5 sm:size-4" />
        <span>Seller Verification</span>
        <ChevronRight className="mx-1 size-3.5 sm:size-4" />
        <span className="text-gray-900">Seller Verification Details</span>
      </div>

      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Seller Verification
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Manage seller verification and their account permissions here.
        </p>
      </div>

      <div className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        {/* Seller Information Section */}
        <div className="mb-6 sm:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6">
            Seller Information
          </h2>

          <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:gap-6 lg:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                User name
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <input
                  type="text"
                  placeholder="First name"
                  className="h-11 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:w-[249.5px]"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:w-[249.5px]"
                />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Company Name (Optional)
              </label>
              <input
                type="text"
                className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]"
              />
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea
              rows={1}
              className="h-11 w-full resize-none rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[1046px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]"
              />
            </div>
          </div>
        </div>

        {/* Store Information Section */}
        <div className="mb-6 sm:mb-8">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:mb-6">
            Store Information:
          </h2>

          <div className="mb-4 grid grid-cols-1 gap-4 sm:mb-6 sm:gap-6 lg:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Store name
              </label>
              <input
                type="text"
                placeholder="Store name"
                className="h-11 w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:w-[249.5px]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Type of Products
              </label>
              <input
                type="text"
                className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]"
              />
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Store Username
            </label>
            <input
              type="text"
              className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 sm:w-[249.5px]"
            />
          </div>

          <div className="mb-4 sm:mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              rows={1}
              className="h-11 w-full resize-none rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[1046px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Website
              </label>
              <input
                type="url"
                placeholder="Website link"
                className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Social Media Accounts
              </label>
              <select className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 lg:w-[515px]">
                <option>Select...</option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>Twitter</option>
                <option>LinkedIn</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col justify-end gap-3 sm:flex-row sm:gap-4">
          <Button
            className="w-full border-0 bg-gray-100 text-orange-500 hover:bg-gray-200 sm:w-[297px]"
            style={{ height: "56px", borderRadius: "8px" }}
            onClick={() => setShowRejectionModal(true)}
          >
            Reject Seller
          </Button>
          <Button
            className="w-full bg-orange-500 text-white hover:bg-orange-600 sm:w-[297px]"
            style={{ height: "56px", borderRadius: "8px" }}
            onClick={() => setShowApprovalModal(true)}
          >
            Approve Seller Verification
          </Button>
        </div>
      </div>
    </main>
  );

  const renderSellerVerification = () => (
    <main className="p-4 sm:p-6">
      {/* Breadcrumb */}
      <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <ChevronRight className="mx-1 size-3.5 sm:size-4" />
        <span className="text-gray-900">Seller Verification</span>
      </div>

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Seller Verification
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Manage seller verification and their account permissions here.
        </p>
      </div>

      <div className="w-full rounded-lg border bg-white shadow-sm lg:h-[1150px] lg:w-[1138px]">
        {/* Top Bar */}
        <div className="border-b p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-base font-semibold sm:text-lg">
              All Users ({filteredSellers.length})
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="relative w-full sm:w-[375px]">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search name, email, store or status"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // reset to page 1 when searching
                  }}
                  className="w-full pl-10"
                  style={{ height: "48px", borderRadius: "12px" }}
                />
              </div>
              {/* Buttons */}
              <div className="flex items-center gap-1">
                <Button
                  className="flex items-center bg-orange-500 text-white hover:bg-orange-600"
                  style={{
                    width: "84px",
                    height: "32px",
                    borderRadius: "16px",
                  }}
                >
                  <img
                    src="/icons/filter-icon.png"
                    alt="Filter"
                    className="ml-1 size-4"
                  />
                  Filter
                </Button>
                <Button
                  className="flex items-center bg-green-500 text-white hover:bg-green-600"
                  style={{
                    width: "95px",
                    height: "32px",
                    borderRadius: "16px",
                  }}
                  onClick={() => setShowApprovalModal(true)}
                >
                  <img
                    src="/icons/approve-icon.png"
                    alt="Approve"
                    className="ml-1 size-4"
                  />
                  Approve
                </Button>
                <Button
                  className="flex items-center bg-red-500 text-white hover:bg-red-600"
                  style={{
                    width: "91px",
                    height: "32px",
                    borderRadius: "16px",
                  }}
                  onClick={() => setShowRejectionModal(true)}
                >
                  <img
                    src="/icons/ban-icon.png"
                    alt="Reject"
                    className="ml-1 size-4"
                  />
                  Reject
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto lg:overflow-visible">
          <table className="w-full min-w-[720px] lg:min-w-0">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  <input type="checkbox" className="rounded" />
                  <span className="ml-2">Select All</span>
                </th>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  Seller Name
                </th>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  Email
                </th>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  Store Name
                </th>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  Submitted On
                </th>
                <th className="p-4 text-left text-sm font-medium text-gray-600 sm:px-6">
                  Status
                </th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {currentSellers.length > 0 ? (
                currentSellers.map((seller) => (
                  <tr key={seller.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 sm:px-6">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="p-4 text-sm font-medium text-gray-900 sm:px-6">
                      {seller.name}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {seller.email}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {seller.storeName}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {seller.submittedOn}
                    </td>
                    <td className="p-4 sm:px-6">
                      <span
                        className={`inline-flex items-center justify-center text-xs font-medium ${getSellerStatusBadge(
                          seller.status
                        )}`}
                        style={{
                          width: "93px",
                          height: "27px",
                          borderRadius: "13.5px",
                        }}
                      >
                        {seller.status}
                      </span>
                    </td>
                    <td className="relative p-4 sm:px-6">
                      <MoreHorizontal
                        className="size-4 cursor-pointer text-gray-400"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === seller.id ? null : seller.id
                          )
                        }
                      />
                      {openDropdown === seller.id && (
                        <div className="absolute right-2 top-10 z-10 h-[123px] w-[204px] rounded-lg border border-gray-200 bg-white shadow-lg">
                          <div className="py-2">
                            <div
                              className="h-[36px] w-[180px] cursor-pointer px-4 py-2 text-sm text-orange-500 hover:bg-gray-50"
                              onClick={() => {
                                setSelectedSeller({
                                  id: seller.id,
                                  name: seller.name,
                                  email: seller.email,
                                  storeName: seller.storeName,
                                  submittedOn: seller.submittedOn,
                                  status: seller.status,
                                });
                                setShowSellerDetails(true);
                                setOpenDropdown(null);
                              }}
                            >
                              View Details
                            </div>
                            <div
                              className="h-[36px] w-[180px] cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              onClick={() => {
                                setShowApprovalModal(true);
                                setOpenDropdown(null);
                              }}
                            >
                              Approve
                            </div>
                            <div
                              className="h-[36px] w-[180px] cursor-pointer px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              onClick={() => {
                                setShowRejectionModal(true);
                                setOpenDropdown(null);
                              }}
                            >
                              Reject
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="p-6 text-center text-sm text-gray-500"
                  >
                    No sellers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ✅ Pagination */}
        {totalPages > 1 && (
          <div className="border-t p-4 sm:p-6">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              {/* Previous */}
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
              >
                <ChevronLeft className="mr-2 size-4" />
                Previous
              </Button>

              {/* Page Numbers */}
              <div className="flex items-center space-x-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`size-8 p-0 ${
                      currentPage === i + 1
                        ? "bg-orange-500 text-white"
                        : "bg-transparent text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>

              {/* Next */}
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
              >
                Next
                <ChevronRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
  const renderUserManagement = () => (
    <main className="p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <ChevronRight className="mx-1 size-3.5 sm:size-4" />
        <span className="text-gray-900">User Management</span>
      </div>

      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          User Management
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Manage your team members and their account permissions here.
        </p>
      </div>

      <div className="rounded-lg border bg-white shadow-sm">
        {/* Header with Search */}
        <div className="border-b p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-base font-semibold sm:text-lg">
              All Users ({filteredUsers.length})
            </h2>
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:w-auto">
              <div className="relative w-full sm:w-[375px]">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search name, email, or role"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // reset to page 1 when searching
                  }}
                  className="w-full pl-10"
                  style={{ height: "48px", borderRadius: "12px" }}
                />
              </div>
              <Button
                className="w-full bg-orange-500 text-white hover:bg-orange-600 sm:w-[84px]"
                style={{ height: "32px", borderRadius: "16px" }}
              >
                <Filter className="mr-2 size-4" />
                Filter
              </Button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto lg:overflow-visible">
          <table className="w-full min-w-[720px] lg:min-w-0">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left text-xs font-medium text-gray-600 sm:px-6 sm:text-sm">
                  Name
                </th>
                <th className="p-4 text-left text-xs font-medium text-gray-600 sm:px-6 sm:text-sm">
                  Email
                </th>
                <th className="p-4 text-left text-xs font-medium text-gray-600 sm:px-6 sm:text-sm">
                  Role
                </th>
                <th className="p-4 text-left text-xs font-medium text-gray-600 sm:px-6 sm:text-sm">
                  Last Active
                </th>
                <th className="p-4 text-left text-xs font-medium text-gray-600 sm:px-6 sm:text-sm">
                  Status
                </th>
                <th className="w-12"></th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 sm:px-6">
                      <div className="flex items-center">
                        <img
                          src={user.avatar || "/placeholder.svg"}
                          alt={user.name}
                          className="mr-3 object-cover"
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "8px",
                          }}
                        />
                        <span
                          className="cursor-pointer text-sm font-medium text-gray-900 hover:text-orange-500"
                          onClick={() => handleUserClick(user)}
                        >
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {user.email}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {user.role}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {user.lastActive}
                    </td>
                    <td className="p-4 sm:px-6">
                      <span
                        className={`inline-flex items-center justify-center text-xs font-medium ${getStatusBadge(
                          user.status
                        )}`}
                        style={{
                          width: "93px",
                          height: "27px",
                          borderRadius: "13.5px",
                        }}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="p-4 sm:px-6">
                      <MoreHorizontal className="size-4 cursor-pointer text-gray-400" />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="p-6 text-center text-sm text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ✅ Pagination */}
        {totalPages > 1 && (
          <div className="border-t p-4 sm:p-6">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              {/* Previous */}
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
              >
                <ChevronLeft className="mr-2 size-4" />
                Previous
              </Button>

              {/* Page Numbers */}
              <div className="flex items-center space-x-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`size-8 p-0 ${
                      currentPage === i + 1
                        ? "bg-orange-500 text-white"
                        : "bg-transparent text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>

              {/* Next */}
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
              >
                Next
                <ChevronRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );

  const renderProductApprovalModeration = () => (
    <main className="p-4 sm:p-6">
      {/* Breadcrumb */}
      <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <ChevronRight className="mx-1 size-3.5 sm:size-4" />
        <span className="text-gray-900">Product Approval/Moderation</span>
      </div>

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Product Approval/Moderation
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Review, approve, reject, or edit product listings submitted by
          sellers.
        </p>
      </div>

      {/* Card */}
      <div
        className="mx-auto w-full max-w-[1138px] rounded-lg border bg-white shadow-sm"
        style={{ height: "auto" }}
      >
        {/* Search & Actions */}
        <div className="border-b p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-base font-semibold sm:text-lg">All Products</h2>
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:w-auto">
              <div className="relative w-full sm:w-[375px]">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search product, seller, category or status"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10"
                  style={{ height: "48px", borderRadius: "12px" }}
                />
              </div>
              <div className="flex flex-row space-x-1">
                <Button
                  className="w-full bg-orange-500 text-white hover:bg-orange-600 sm:w-[84px]"
                  style={{ height: "32px", borderRadius: "16px" }}
                  onClick={() => setShowApprovalModal(true)}
                >
                  <img
                    src="/icons/filter-icon.png"
                    alt="Filter"
                    className="ml-1 size-4"
                  />
                  Filter
                </Button>
                <Button
                  className="w-[90px] bg-green-500 text-white hover:bg-green-600 sm:w-[107px]"
                  style={{ height: "32px", borderRadius: "16px" }}
                  onClick={() => setShowApprovalModal(true)}
                >
                  <img
                    src="/icons/approve-icon.png"
                    alt="Approve"
                    className="ml-1 size-4"
                  />
                  Approve
                </Button>
                <Button
                  className="w-full bg-red-500 text-white hover:bg-red-600 sm:w-[91px]"
                  style={{ height: "32px", borderRadius: "16px" }}
                  onClick={() => setShowRejectionModal(true)}
                >
                  <img
                    src="/icons/ban-icon.png"
                    alt="Reject"
                    className="ml-1 size-4"
                  />
                  Reject
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto lg:overflow-visible">
          <table className="w-full min-w-[900px] lg:min-w-0">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  <input type="checkbox" className="rounded" />
                  <span className="ml-3">Select All</span>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Thumbnail
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Product Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Seller Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Category
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Submitted On
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 sm:px-6 sm:text-sm">
                  Status
                </th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {currentProducts.length > 0 ? (
                currentProducts.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 sm:px-6">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="p-4 sm:px-6">
                      <img
                        src={product.thumbnail}
                        alt={product.productName}
                        className="size-12 rounded object-cover"
                      />
                    </td>
                    <td className="p-4 sm:px-6 font-medium text-gray-900">
                      {product.productName}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {product.sellerName}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {product.category}
                    </td>
                    <td className="p-4 text-sm text-gray-600 sm:px-6">
                      {product.submittedOn}
                    </td>
                    <td className="p-4 sm:px-6">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-medium sm:text-xs ${
                          product.status === "Approved"
                            ? "bg-green-100 text-green-800"
                            : product.status === "Rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="relative p-4 sm:px-6">
                      <MoreHorizontal
                        className="size-4 cursor-pointer text-gray-400"
                        onClick={() =>
                          setDropdownOpen(
                            dropdownOpen === product.id.toString()
                              ? null
                              : product.id.toString()
                          )
                        }
                      />
                      {dropdownOpen === product.id.toString() && (
                        <div className="absolute right-0 top-8 z-10 w-[204px] rounded-lg border bg-white shadow-lg">
                          <div
                            className="cursor-pointer px-4 py-2 text-orange-500 hover:bg-gray-50"
                            onClick={() => {
                              setDropdownOpen(null);
                              setSelectedProduct(product);
                              setShowProductDetails(true);
                            }}
                          >
                            View Product Details
                          </div>
                          <div
                            className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50"
                            onClick={() => {
                              setDropdownOpen(null);
                              setShowApprovalModal(true);
                            }}
                          >
                            Approve
                          </div>
                          <div
                            className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50"
                            onClick={() => {
                              setDropdownOpen(null);
                              setShowRejectionModal(true);
                            }}
                          >
                            Reject
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="p-6 text-center text-sm text-gray-500"
                  >
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* ✅ Functional Pagination */}
          <div className="border-t p-4 sm:p-6">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <Button
                variant="outline"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center bg-transparent"
              >
                <ChevronLeft className="mr-2 size-4" />
                Previous
              </Button>

              <div className="flex items-center space-x-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .slice(
                    Math.max(0, currentPage - 2),
                    Math.min(totalPages, currentPage + 1 + 1)
                  )
                  .map((page) => (
                    <Button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`size-8 p-0 ${
                        currentPage === page
                          ? "bg-orange-500 text-white"
                          : "bg-transparent"
                      }`}
                      variant={currentPage === page ? "default" : "outline"}
                    >
                      {page}
                    </Button>
                  ))}
              </div>

              <Button
                variant="outline"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center bg-transparent"
              >
                Next
                <ChevronRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
  const renderDashboard = () => (
    <main className="p-4 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Welcome Admin_name
        </h2>
        <img
          src="/icons/hand-icon.png"
          alt="Wave"
          className="ml-2 size-5 sm:size-6"
        />
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card, index) => (
          <Card
            key={index}
            className="w-full border-0 shadow-sm lg:w-[262px]"
            style={{ height: "161px", borderRadius: "14px" }}
          >
            <CardContent className="h-full p-4 sm:p-6">
              <div className="flex h-full items-center justify-between">
                <div>
                  <p className="mb-1 text-xs font-medium text-gray-600 sm:text-sm">
                    {card.title}
                  </p>
                  <p className="text-xl font-bold text-gray-900 sm:text-2xl">
                    {card.value}
                  </p>
                  <div className="mt-2 flex items-center">
                    <span
                      className={`text-[11px] sm:text-xs ${
                        card.changeType === "positive"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {card.change}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src={card.icon || "/placeholder.svg"}
                    alt=""
                    className="size-[48px] sm:size-[60px]"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Actions */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-auto">
          <Card
            className="w-full border-0 shadow-sm lg:w-[560px]"
            style={{ height: "401px" }}
          >
            <CardContent className="h-full p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between sm:mb-6">
                <div className="flex space-x-4 sm:space-x-6">
                  <button
                    className={`border-b-2 pb-2 text-sm font-medium ${
                      activeTab === "Sales"
                        ? "border-gray-900 text-gray-900"
                        : "border-transparent text-gray-500"
                    }`}
                    onClick={() => setActiveTab("Sales")}
                  >
                    Sales
                  </button>
                  <button
                    className={`border-b-2 pb-2 text-sm font-medium ${
                      activeTab === "Orders"
                        ? "border-gray-900 text-gray-900"
                        : "border-transparent text-gray-500"
                    }`}
                    onClick={() => setActiveTab("Orders")}
                  >
                    Orders
                  </button>
                </div>
                <Select defaultValue="october">
                  <SelectTrigger className="w-28 sm:w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="october">October</SelectItem>
                    <SelectItem value="november">November</SelectItem>
                    <SelectItem value="december">December</SelectItem>
                    <SelectItem value="december">January</SelectItem>
                    <SelectItem value="december">February</SelectItem>
                    <SelectItem value="december">March</SelectItem>
                    <SelectItem value="december">April</SelectItem>
                    <SelectItem value="december">May</SelectItem>
                    <SelectItem value="december">June</SelectItem>
                    <SelectItem value="december">July</SelectItem>
                    <SelectItem value="december">August</SelectItem>
                    <SelectItem value="december">September</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <h3 className="mb-3 text-base font-semibold sm:mb-4 sm:text-lg">
                Sales Details
              </h3>

              <div className="relative h-48">
                <div className="absolute inset-0 flex items-end justify-between px-2">
                  <div className="absolute left-0 top-0 flex h-full flex-col justify-between text-[10px] text-gray-400 sm:text-xs">
                    <span>100%</span>
                    <span>80%</span>
                    <span>60%</span>
                    <span>40%</span>
                    <span>20%</span>
                    <span>0%</span>
                  </div>

                  <div className="relative ml-6 h-full flex-1">
                    <svg
                      className="size-full"
                      viewBox="0 0 350 160"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id="salesGradient"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#ff6b35"
                            stopOpacity="0.2"
                          />
                          <stop
                            offset="100%"
                            stopColor="#ff6b35"
                            stopOpacity="0.05"
                          />
                        </linearGradient>
                      </defs>

                      <polyline
                        fill="none"
                        stroke="#ff6b35"
                        strokeWidth="2"
                        points="20,130 50,110 80,120 110,90 140,50 170,70 200,100 230,85 260,90 290,95"
                      />

                      <polygon
                        fill="url(#salesGradient)"
                        points="20,130 50,110 80,120 110,90 140,50 170,70 200,100 230,85 260,90 290,95 290,160 20,160"
                      />

                      <circle cx="140" cy="50" r="3" fill="#ff6b35" />

                      <rect
                        x="115"
                        y="30"
                        width="50"
                        height="16"
                        fill="#ff6b35"
                        rx="3"
                      />
                      <text
                        x="140"
                        y="41"
                        textAnchor="middle"
                        fill="white"
                        fontSize="9"
                      >
                        64,564.77
                      </text>
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-0 left-6 right-0 flex justify-between px-2 text-[10px] text-gray-400 sm:text-xs">
                  <span>0k</span>
                  <span>10k</span>
                  <span>20k</span>
                  <span>30k</span>
                  <span>40k</span>
                  <span>50k</span>
                  <span>60k</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-auto">
          <Card
            className="w-full border-0 shadow-sm lg:w-[554px]"
            style={{ height: "401px" }}
          >
            <CardContent className="h-full p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-between sm:mb-6">
                <div className="flex items-center">
                  <div className="mr-2 flex size-6 items-center justify-center rounded bg-yellow-100">
                    <span className="text-sm text-yellow-600">⚠</span>
                  </div>
                  <h3 className="text-base font-semibold sm:text-lg">
                    Pending Actions
                  </h3>
                </div>
                <Select defaultValue="october">
                  <SelectTrigger className="w-28 sm:w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="october">October</SelectItem>
                    <SelectItem value="november">November</SelectItem>
                    <SelectItem value="december">December</SelectItem>
                    <SelectItem value="december">January</SelectItem>
                    <SelectItem value="december">February</SelectItem>
                    <SelectItem value="december">March</SelectItem>
                    <SelectItem value="december">April</SelectItem>
                    <SelectItem value="december">May</SelectItem>
                    <SelectItem value="december">June</SelectItem>
                    <SelectItem value="december">July</SelectItem>
                    <SelectItem value="december">August</SelectItem>
                    <SelectItem value="december">September</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {pendingActions.map((action) => (
                  <div
                    key={action.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex-1">
                      <div className="mb-1 flex items-center">
                        <span className="mr-2 text-sm font-medium text-gray-900">
                          {action.id}.
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          {action.title}
                        </span>
                      </div>
                      <p className="ml-4 text-xs text-gray-500">
                        {action.description}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className={`${action.actionColor} px-3 py-1 text-[11px] text-white sm:text-xs`}
                      style={{
                        width: "93px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      {action.action}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Featured Products */}
      <div className="mt-8">
        <Card className="w-full max-w-[1138px] border-0 shadow-sm">
          <CardContent className="p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h3 className="text-base font-semibold sm:text-lg">
                Featured Products
              </h3>
              <Select defaultValue="october">
                <SelectTrigger className="w-28 sm:w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="october">October</SelectItem>
                  <SelectItem value="november">November</SelectItem>
                  <SelectItem value="december">December</SelectItem>
                  <SelectItem value="december">January</SelectItem>
                  <SelectItem value="december">February</SelectItem>
                  <SelectItem value="december">March</SelectItem>
                  <SelectItem value="december">April</SelectItem>
                  <SelectItem value="december">May</SelectItem>
                  <SelectItem value="december">June</SelectItem>
                  <SelectItem value="december">July</SelectItem>
                  <SelectItem value="december">August</SelectItem>
                  <SelectItem value="december">September</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Added scroll container for mobile */}
            <div className="w-full overflow-x-auto">
              <div className="min-w-[600px]">
                {" "}
                {/* Minimum width to ensure proper display */}
                <table className="w-full">
                  <thead>
                    <tr
                      className="border-b bg-gray-50"
                      style={{
                        width: "1074px",
                        height: "48px",
                        borderRadius: "12px",
                      }}
                    >
                      <th className="py-3 text-left text-xs font-medium text-gray-600 sm:text-sm">
                        Product Name
                      </th>
                      <th className="py-3 text-left text-xs font-medium text-gray-600 sm:text-sm">
                        <span className="hidden sm:inline">
                          Number of products
                        </span>
                        <span className="sm:hidden">Products</span>
                      </th>
                      <th className="py-3 text-left text-xs font-medium text-gray-600 sm:text-sm">
                        Date - Time
                      </th>
                      <th className="py-3 text-left text-xs font-medium text-gray-600 sm:text-sm">
                        Amount
                      </th>
                      <th className="hidden py-3 text-left text-xs font-medium text-gray-600 sm:table-cell sm:text-sm">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {featuredProducts.map((product) => (
                      <tr key={product.id} className="border-b">
                        <td className="py-4">
                          <div className="flex items-center">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="mr-3 size-9 rounded-lg object-cover sm:size-10"
                            />
                            <span className="text-sm font-medium text-gray-900">
                              {product.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 text-xs text-gray-600 sm:text-sm">
                          {product.items}
                        </td>
                        <td className="py-4 text-xs text-gray-600 sm:text-sm">
                          {product.date}
                        </td>
                        <td className="py-4 text-xs font-medium text-gray-900 sm:text-sm">
                          {product.amount}
                        </td>
                        <td className="hidden py-4 sm:table-cell">
                          <span
                            className="inline-flex items-center justify-center bg-teal-100 text-[11px] font-medium text-teal-800 sm:text-xs"
                            style={{
                              width: "93px",
                              height: "27px",
                              borderRadius: "13.5px",
                            }}
                          >
                            {product.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );

  const renderReportedItems = () => (
    <main className="p-4 sm:p-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center text-xs text-gray-500 sm:text-sm">
        <span>Admin Dashboard</span>
        <ChevronRight className="mx-2 size-4" />
        <span className="text-gray-900">Reported Items</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Reported Items
        </h1>
        <p className="text-gray-600">
          Review content reported by users and take moderation action
        </p>
      </div>

      {/* Card */}
      <div className="rounded-lg border bg-white shadow-sm">
        {/* Search & Actions */}
        <div className="border-b p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-lg font-semibold">All Reported Items</h2>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search name, reporter or reason"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1); // reset to first page on search
                  }}
                  className="h-12 w-full rounded-[12px] pl-10 lg:w-[375px]"
                />
              </div>

              <div className="flex flex-row space-x-2">
                <Button className="h-8 w-full justify-center rounded-[16px] bg-orange-500 text-white hover:bg-orange-600 sm:w-auto lg:h-[32px] lg:w-[84px]">
                  <Filter className="mr-2 size-4" />
                  Filter
                </Button>

                <Button
                  className="h-8 w-full justify-center rounded-[16px] bg-red-500 text-white hover:bg-red-600 sm:w-auto lg:h-[32px] lg:w-[140px]"
                  onClick={() => setShowReportedItemApprovalModal(true)}
                >
                  Dismiss/Remove
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[1024px]">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:px-6 sm:py-4 sm:text-sm">
                    <input type="checkbox" className="rounded" />
                    <span className="ml-2 hidden sm:inline">Select All</span>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:px-6 sm:py-4 sm:text-sm">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:px-6 sm:py-4 sm:text-sm">
                    Reported Name
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:px-6 sm:py-4 sm:text-sm md:table-cell">
                    Reporter
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:table-cell sm:px-6 sm:py-4 sm:text-sm">
                    Reason
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:px-6 sm:py-4 sm:text-sm md:table-cell">
                    Reported On
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 sm:table-cell sm:px-6 sm:py-4 sm:text-sm">
                    Status
                  </th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="px-4 py-3 sm:px-6 sm:py-4">
                        <input type="checkbox" className="rounded" />
                      </td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="size-10 rounded object-cover"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900 sm:px-6 sm:py-4">
                        <div className="flex flex-col">
                          <span className="text-sm">{item.name}</span>
                          <span className="text-xs text-gray-500 sm:hidden">
                            {item.reason}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 sm:px-6 sm:py-4 md:table-cell">
                        {item.reporter}
                      </td>
                      <td className="px-4 py-3 text-gray-600 sm:table-cell sm:px-6 sm:py-4">
                        {item.reason}
                      </td>
                      <td className="px-4 py-3 text-gray-600 sm:px-6 sm:py-4 md:table-cell">
                        {item.date}
                      </td>
                      <td className="hidden px-4 py-3 sm:table-cell sm:px-6 sm:py-4">
                        <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800 sm:text-sm">
                          Pending
                        </span>
                      </td>
                      <td className="relative px-4 py-3 sm:px-6 sm:py-4">
                        <MoreHorizontal
                          className="size-4 cursor-pointer text-gray-400"
                          onClick={() =>
                            setDropdownOpen(
                              dropdownOpen === item.id.toString()
                                ? null
                                : item.id.toString()
                            )
                          }
                        />
                        {dropdownOpen === item.id.toString() && (
                          <div className="absolute right-0 top-8 z-10 h-[90px] w-[204px] rounded-lg border bg-white shadow-lg">
                            <div className="p-2">
                              <button
                                className="w-full whitespace-nowrap px-4 py-2 text-left font-medium text-orange-500 hover:bg-gray-50"
                                onClick={() => {
                                  setDropdownOpen(null);
                                  setShowReportedItemDetails(true);
                                }}
                              >
                                View Product Details
                              </button>
                              <button
                                className="w-full px-4 py-2 text-left text-gray-600 hover:bg-gray-50"
                                onClick={() => {
                                  setDropdownOpen(null);
                                  setShowReportedItemApprovalModal(true);
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-6 text-center text-sm text-gray-500"
                    >
                      No reported items found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✅ Functional Pagination */}
        <div className="border-t p-4 sm:p-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <Button
              variant="outline"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center bg-transparent"
            >
              <ChevronLeft className="mr-2 size-4" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(
                  Math.max(0, currentPage - 2),
                  Math.min(totalPages, currentPage + 2)
                )
                .map((page) => (
                  <Button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`size-8 p-0 ${
                      currentPage === page
                        ? "bg-orange-500 text-white"
                        : "bg-transparent"
                    }`}
                    variant={currentPage === page ? "default" : "outline"}
                  >
                    {page}
                  </Button>
                ))}
            </div>

            <Button
              variant="outline"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center bg-transparent"
            >
              Next
              <ChevronRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </main>
  );

  const renderCategoryManagement = () => (
    <div className="p-4 sm:p-8">
      {/* Breadcrumb */}
      <div className="mb-4 flex flex-wrap items-center text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <span className="mx-2">›</span>
        <span>Category Management</span>
      </div>

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Category Management
        </h1>
        <p className="text-gray-600">
          Create, edit, organize, or delete categories and subcategories used to
          classify products.
        </p>
      </div>

      {/* Search and Actions */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <input
          type="text"
          placeholder="Search name"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset page on search
          }}
          className="w-full rounded-[12px] border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-orange-500 sm:w-[375px]"
          style={{ height: "48px" }}
        />
        <div className="flex flex-row space-x-1">
          <button
            className="flex h-10 w-[150px] items-center justify-center gap-2 rounded-full bg-orange-500 text-sm font-medium text-white hover:bg-orange-600 sm:h-[32px] sm:w-[84px]"
            style={{ fontSize: "14px" }}
          >
            <svg
              className="size-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Filter
          </button>
          <button
            onClick={() => {
              setShowCategoryModal(true);
            }}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full text-sm font-medium text-white sm:h-[32px] sm:w-[173px]"
            style={{
              fontSize: "14px",
              backgroundColor: "#00b69b",
            }}
          >
            <svg
              className="size-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add New Category
          </button>
        </div>
      </div>

      {/* Categories Table */}
      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <div className="min-w-[900px]">
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left sm:px-6 sm:py-4">
                  <input type="checkbox" className="rounded" />
                  <span className="ml-2 text-xs font-medium text-gray-900 sm:ml-3 sm:text-sm">
                    Select All
                  </span>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                  Category Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm md:table-cell">
                  Subcategories
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm md:table-cell">
                  Product Count
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                  Status
                </th>
                <th className="px-4 py-3 sm:px-6 sm:py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentCategories.length > 0 ? (
                currentCategories.map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 sm:px-6 sm:py-4">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4">
                      <img
                        src={category.icon || "/placeholder.svg"}
                        alt={category.name}
                        className="size-8 rounded-lg object-contain sm:size-10"
                      />
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4">
                      <span className="text-sm font-medium text-gray-900">
                        {category.name}
                      </span>
                      <div className="mt-1 text-xs text-gray-500 md:hidden">
                        {category.subcategories}
                      </div>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 md:table-cell">
                      <span className="text-sm text-gray-600">
                        {category.subcategories}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 md:table-cell">
                      <span className="text-sm text-gray-900">
                        {category.count}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4">
                      <span
                        className={`inline-flex items-center justify-center px-3 py-1 text-xs font-medium ${
                          category.status === "Active"
                            ? "text-white"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                        style={{
                          width: "93px",
                          height: "27px",
                          borderRadius: "14px",
                          backgroundColor:
                            category.status === "Active"
                              ? "#00b69b"
                              : undefined,
                        }}
                      >
                        {category.status}
                      </span>
                    </td>
                    <td className="relative px-4 py-3 sm:px-6 sm:py-4">
                      <MoreHorizontal
                        className="size-4 cursor-pointer text-gray-400"
                        onClick={() =>
                          setDropdownOpen(
                            dropdownOpen === category.id.toString()
                              ? null
                              : category.id.toString()
                          )
                        }
                      />
                      {dropdownOpen === category.id.toString() && (
                        <div
                          className="absolute right-0 top-8 z-10 rounded-lg border bg-white shadow-lg"
                          style={{ width: "204px", height: "90px" }}
                        >
                          <div className="py-2">
                            <div
                              className="cursor-pointer whitespace-nowrap px-4 py-2 text-sm font-medium text-orange-500 hover:bg-gray-50"
                              style={{ width: "180px", height: "36px" }}
                              onClick={() => {
                                setDropdownOpen(null);
                                setShowCategoryModal(true);
                              }}
                            >
                              View
                            </div>
                            <div
                              className="cursor-pointer whitespace-nowrap px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                              style={{ width: "180px", height: "36px" }}
                              onClick={() => {
                                setDropdownOpen(null);
                                // Handle remove category
                              }}
                            >
                              Remove
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-6 text-center text-sm text-gray-500"
                  >
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ✅ Functional Pagination */}
      <div className="border-t p-4 sm:p-6">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <Button
            variant="outline"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center bg-transparent"
          >
            <ChevronLeft className="mr-2 size-4" />
            Previous
          </Button>

          <div className="flex items-center space-x-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .slice(
                Math.max(0, currentPage - 2),
                Math.min(totalPages, currentPage + 2)
              )
              .map((page) => (
                <Button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`size-8 p-0 ${
                    currentPage === page
                      ? "bg-orange-500 text-white"
                      : "bg-transparent"
                  }`}
                  variant={currentPage === page ? "default" : "outline"}
                >
                  {page}
                </Button>
              ))}
          </div>

          <Button
            variant="outline"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center bg-transparent"
          >
            Next
            <ChevronRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderBannerPromotionsManagement = () => (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <div className="mb-2 text-xs text-gray-500 sm:text-sm">
            Admin Dashboard &gt; Banner / Promotions Management
          </div>
          <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
            Banner / Promotions Management
          </h1>
          <p className="text-gray-600">
            Create, edit, organize, or delete banners and promotions displayed
            on your platform.
          </p>
        </div>

        {/* Search and Actions */}
        <div className="mb-6 flex flex-col items-stretch justify-end gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            placeholder="Search name"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // reset to page 1 when searching
            }}
            className="h-12 w-full rounded-[12px] border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-orange-500 sm:w-[375px]"
          />
          <div className="flex flex-row space-x-2">
            <button className="flex h-10 w-[150px] items-center justify-center gap-2 rounded-full bg-orange-500 text-sm font-medium text-white hover:bg-orange-600 sm:h-[32px] sm:w-[84px]">
              <Filter className="size-3" />
              <span className="sm:inline">Filter</span>
            </button>
            <button
              onClick={() => setShowBannerEditModal(true)}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full text-sm font-medium text-white sm:h-[32px] sm:w-[173px]"
              style={{ backgroundColor: "#00b69b" }}
            >
              <Plus className="size-3" />
              Add Banner
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
          <div className="min-w-[900px]">
            <table className="w-full">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-4 text-left sm:px-6">
                    <div className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-xs font-medium text-gray-700 sm:ml-3 sm:text-sm">
                        Select All
                      </span>
                    </div>
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm">
                    Banner Image
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm">
                    Title
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm md:table-cell">
                    Placement
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm lg:table-cell">
                    Start Date
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm lg:table-cell">
                    End Date
                  </th>
                  <th className="p-4 text-left text-xs font-medium text-gray-700 sm:px-6 sm:text-sm">
                    Status
                  </th>
                  <th className="p-4 sm:px-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {currentBanners.length > 0 ? (
                  currentBanners.map((banner) => (
                    <tr key={banner.id} className="hover:bg-gray-50">
                      <td className="p-4 sm:px-6">
                        <input type="checkbox" className="rounded" />
                      </td>
                      <td className="p-4 sm:px-6">
                        <img
                          src="/images/banner-gradient.png"
                          alt="Banner"
                          className="size-10 rounded object-cover"
                        />
                      </td>
                      <td className="p-4 sm:px-6">
                        <span className="text-sm font-medium text-gray-900">
                          {banner.title}
                        </span>
                      </td>
                      <td className="p-4 sm:px-6 md:table-cell">
                        <span className="text-sm text-gray-600">
                          {banner.placement}
                        </span>
                      </td>
                      <td className="p-4 sm:px-6 lg:table-cell">
                        <span className="text-sm text-gray-600">01-Aug-25</span>
                      </td>
                      <td className="p-4 sm:px-6 lg:table-cell">
                        <span className="text-sm text-gray-600">15-Aug-25</span>
                      </td>
                      <td className="p-4 sm:px-6">
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${
                            banner.status === "Active"
                              ? "text-white"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                          style={{
                            width: "93px",
                            height: "27px",
                            backgroundColor:
                              banner.status === "Active"
                                ? "#00b69b"
                                : undefined,
                          }}
                        >
                          {banner.status}
                        </span>
                      </td>
                      <td className="relative p-4 sm:px-6">
                        <MoreHorizontal
                          className="size-4 cursor-pointer text-gray-400"
                          onClick={() =>
                            setDropdownOpen(
                              dropdownOpen === banner.id.toString()
                                ? null
                                : banner.id.toString()
                            )
                          }
                        />
                        {dropdownOpen === banner.id.toString() && (
                          <div className="absolute right-0 top-8 z-10 h-[90px] w-[204px] rounded-lg border bg-white shadow-lg">
                            <div className="space-y-1 p-3">
                              <button
                                type="button"
                                className="block w-full rounded text-left text-sm text-orange-500 transition-colors hover:bg-gray-50"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowBannerEditModal(true);
                                  setDropdownOpen(null);
                                }}
                              >
                                Edit
                              </button>
                              <button className="block w-full rounded text-left text-sm text-gray-600 transition-colors hover:bg-gray-50">
                                Remove
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-6 text-center text-sm text-gray-500"
                    >
                      No banners found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✅ Functional Pagination */}
        <div className="border-t p-4 sm:p-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <Button
              variant="outline"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center bg-transparent"
            >
              <ChevronLeft className="mr-2 size-4" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(
                  Math.max(0, currentPage - 2),
                  Math.min(totalPages, currentPage + 2)
                )
                .map((page) => (
                  <Button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`size-8 p-0 ${
                      currentPage === page
                        ? "bg-orange-500 text-white"
                        : "bg-transparent"
                    }`}
                    variant={currentPage === page ? "default" : "outline"}
                  >
                    {page}
                  </Button>
                ))}
            </div>

            <Button
              variant="outline"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center bg-transparent"
            >
              Next
              <ChevronRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>

      {showBannerEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowBannerEditModal(false)}
          />

          {/* Modal */}
          <div className="relative mx-4 max-h-[90vh] w-[95%] max-w-4xl overflow-y-auto rounded-lg bg-white shadow-xl sm:w-full p-0">
            {/* FORM STATE */}
            {/** You can move this useState outside if this file is large */}
            {(() => {
              return (
                <>
                  {/* Header */}
                  <div className="flex items-center justify-between border-b p-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        Create Banner
                      </h2>
                      <p className="mt-1 text-sm text-gray-600">
                        Add/Edit Banner Modal or Form
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowBannerEditModal(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="size-6" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="space-y-6 p-6">
                    <h3 className="mb-4 text-lg font-medium text-gray-900">
                      Details
                    </h3>

                    <div className="space-y-4">
                      {/* Title */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Banner Title
                        </label>
                        <input
                          type="text"
                          value={form.title}
                          onChange={(e) => {
                            setForm({ ...form, title: e.target.value });
                            setErrors({ ...errors, title: false });
                          }}
                          className={`w-full rounded-lg border px-4 py-3 
                      ${errors.title ? "border-red-500" : "border-gray-300"}
                      focus:ring-orange-500`}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Description
                        </label>
                        <textarea
                          rows={3}
                          value={form.description}
                          onChange={(e) => {
                            setForm({ ...form, description: e.target.value });
                            setErrors({ ...errors, description: false });
                          }}
                          className={`w-full rounded-lg border px-4 py-3 
                      ${
                        errors.description
                          ? "border-red-500"
                          : "border-gray-300"
                      }
                      focus:ring-orange-500`}
                        />
                      </div>

                      {/* Dates */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Start Date
                          </label>
                          <input
                            type="date"
                            value={form.startDate}
                            onChange={(e) => {
                              setForm({ ...form, startDate: e.target.value });
                              setErrors({ ...errors, startDate: false });
                            }}
                            className={`w-full rounded-lg border px-4 py-3 
                        ${
                          errors.startDate
                            ? "border-red-500"
                            : "border-gray-300"
                        }
                        focus:ring-orange-500`}
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            End Date
                          </label>
                          <input
                            type="date"
                            value={form.endDate}
                            onChange={(e) => {
                              setForm({ ...form, endDate: e.target.value });
                              setErrors({ ...errors, endDate: false });
                            }}
                            className={`w-full rounded-lg border px-4 py-3 
                        ${errors.endDate ? "border-red-500" : "border-gray-300"}
                        focus:ring-orange-500`}
                          />
                        </div>
                      </div>

                      {/* Image Upload */}
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                          Image / View Upload
                        </label>

                        <div
                          className={`rounded-lg border-2 border-dashed p-6 text-center 
                      ${errors.image ? "border-red-500" : "border-gray-300"}`}
                        >
                          <input
                            type="file"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setForm({ ...form, image: file });
                                setErrors({ ...errors, image: false });
                              }
                            }}
                            className="hidden"
                            id="banner-upload"
                            accept="image/*"
                          />
                          <label
                            htmlFor="banner-upload"
                            className="cursor-pointer text-gray-500"
                          >
                            {form.image ? form.image.name : "Upload file"}
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col justify-end gap-4 border-t p-6 sm:flex-row">
                    <button
                      type="button"
                      className="w-full rounded-full bg-gray-100 px-8 py-3 font-medium text-orange-500 hover:bg-gray-200 sm:w-auto"
                      onClick={() => setShowBannerEditModal(false)}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      className="w-full rounded-full bg-orange-500 px-8 py-3 font-medium text-white hover:bg-orange-600 sm:w-auto"
                      onClick={handleSave}
                    >
                      Save
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </>
  );

  const renderTransactionsPayouts = () => (
    <div className="p-4 sm:p-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Transactions & Payouts
        </h1>

        {/* Metrics Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Revenue Card */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm text-gray-600">Revenue This Month</p>
                <p className="text-2xl font-bold text-gray-900">$89,000</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full">
                <img
                  src="/images/icon-revenue.png"
                  alt="Revenue"
                  className="size-12"
                />
              </div>
            </div>
            <div className="flex items-center text-sm">
              <span className="mr-1 text-red-500">↓</span>
              <span className="mr-1 text-red-500">4.3%</span>
              <span className="text-gray-500">Down from yesterday</span>
            </div>
          </div>

          {/* Total Orders Card */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm text-gray-600">Total Order</p>
                <p className="text-2xl font-bold text-gray-900">10293</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full">
                <img
                  src="/images/icon-orders.png"
                  alt="Orders"
                  className="size-12"
                />
              </div>
            </div>
            <div className="flex items-center text-sm">
              <img
                src="/images/icon-trending-up.png"
                alt="Up"
                className="mr-1 size-4"
              />
              <span className="mr-1 text-teal-500">1.3%</span>
              <span className="text-gray-500">Up from past week</span>
            </div>
          </div>

          {/* Pending Card */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">2040</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full">
                <img
                  src="/images/icon-pending.png"
                  alt="Pending"
                  className="size-12"
                />
              </div>
            </div>
            <div className="flex items-center text-sm">
              <img
                src="/images/icon-trending-up.png"
                alt="Up"
                className="mr-1 size-4"
              />
              <span className="mr-1 text-teal-500">1.8%</span>
              <span className="text-gray-500">Up from yesterday</span>
            </div>
          </div>

          {/* Failed Card */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm text-gray-600">Failed</p>
                <p className="text-2xl font-bold text-gray-900">2040</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full">
                <img
                  src="/images/icon-failed.png"
                  alt="Failed"
                  className="size-12"
                />
              </div>
            </div>
            <div className="flex items-center text-sm">
              <img
                src="/images/icon-trending-up.png"
                alt="Up"
                className="mr-1 size-4"
              />
              <span className="mr-1 text-teal-500">1.8%</span>
              <span className="text-gray-500">Up from yesterday</span>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------- TRANSACTIONS SECTION ------------------- */}
      <div className="mb-8 rounded-lg border bg-white shadow-sm">
        <div className="p-4 sm:p-6">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            Transactions
          </h2>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Order ID
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    User/Seller
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Method
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Date
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Amount
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Status
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-4 sm:px-6">{item.id}</td>
                    <td className="p-4 sm:px-6">{item.user}</td>
                    <td className="p-4 sm:px-6">{item.method}</td>
                    <td className="p-4 sm:px-6">{item.date}</td>
                    <td className="p-4 sm:px-6">{item.amount}</td>
                    <td className="p-4 sm:px-6">
                      <span
                        className={`flex items-center justify-center text-xs font-medium ${item.color}`}
                        style={{
                          width: "93px",
                          height: "27px",
                          borderRadius: "13.5px",
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="relative p-4 sm:px-6">
                      <MoreHorizontal
                        className="size-4 cursor-pointer text-gray-400"
                        onClick={() =>
                          setTransactionDropdownOpen(
                            transactionDropdownOpen === item.id ? null : item.id
                          )
                        }
                      />
                      {transactionDropdownOpen === item.id && (
                        <div
                          className="absolute right-0 top-8 z-10 rounded-lg border bg-white shadow-lg"
                          style={{ width: "204px", height: "90px" }}
                        >
                          <div className="space-y-1 p-3">
                            <button
                              className="block w-full rounded px-2 py-3 text-left text-sm text-orange-500 hover:bg-gray-50"
                              onClick={() => setTransactionDropdownOpen(null)}
                            >
                              View Details
                            </button>
                            <button
                              className="block w-full rounded px-2 py-3 text-left text-sm text-gray-600 hover:bg-gray-50"
                              onClick={() => setTransactionDropdownOpen(null)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✅ Pagination for Transactions */}
        <div className="border-t p-4 sm:p-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <Button
              variant="outline"
              onClick={() =>
                setCurrentTransactionPage((p) => Math.max(p - 1, 1))
              }
              disabled={currentTransactionPage === 1}
              className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
            >
              <ChevronLeft className="mr-2 size-4" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalTransactionPages }, (_, i) => (
                <Button
                  key={i}
                  onClick={() => setCurrentTransactionPage(i + 1)}
                  className={`size-8 p-0 ${
                    currentTransactionPage === i + 1
                      ? "bg-orange-500 text-white"
                      : "bg-transparent text-gray-700 hover:text-orange-500"
                  }`}
                >
                  {i + 1}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={() =>
                setCurrentTransactionPage((p) =>
                  Math.min(p + 1, totalTransactionPages)
                )
              }
              disabled={currentTransactionPage === totalTransactionPages}
              className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
            >
              Next
              <ChevronRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* ------------------- PAYOUT REQUESTS SECTION ------------------- */}
      <div className="rounded-lg border bg-white shadow-sm">
        <div className="p-4 sm:p-6">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            Payout Requests
          </h2>

          {/* Payout Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Order ID
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Seller
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Method
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Requested On
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Amount
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Status
                  </th>
                  <th className="p-4 text-left font-medium text-gray-700 sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedPayouts.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="p-4 sm:px-6">{item.id}</td>
                    <td className="p-4 sm:px-6">{item.seller}</td>
                    <td className="p-4 sm:px-6">{item.method}</td>
                    <td className="p-4 sm:px-6">{item.date}</td>
                    <td className="p-4 sm:px-6">{item.amount}</td>
                    <td className="p-4 sm:px-6">
                      <span
                        className={`flex items-center justify-center text-xs font-medium ${item.color}`}
                        style={{
                          width: "93px",
                          height: "27px",
                          borderRadius: "13.5px",
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="relative p-4 sm:px-6">
                      <MoreHorizontal
                        className="size-4 cursor-pointer text-gray-400"
                        onClick={() =>
                          setPayoutDropdownOpen(
                            payoutDropdownOpen === item.id ? null : item.id
                          )
                        }
                      />
                      {payoutDropdownOpen === item.id && (
                        <div
                          className="absolute right-0 top-8 z-10 rounded-lg border bg-white shadow-lg"
                          style={{ width: "204px", height: "90px" }}
                        >
                          <div className="space-y-1 p-3">
                            <button
                              className="block w-full rounded px-2 py-3 text-left text-sm text-orange-500 hover:bg-gray-50"
                              onClick={() => setPayoutDropdownOpen(null)}
                            >
                              View Details
                            </button>
                            <button
                              className="block w-full rounded px-2 py-3 text-left text-sm text-gray-600 hover:bg-gray-50"
                              onClick={() => setPayoutDropdownOpen(null)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ✅ Pagination for Payouts */}
        <div className="border-t p-4 sm:p-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <Button
              variant="outline"
              onClick={() => setCurrentPayoutPage((p) => Math.max(p - 1, 1))}
              disabled={currentPayoutPage === 1}
              className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
            >
              <ChevronLeft className="mr-2 size-4" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalPayoutPages }, (_, i) => (
                <Button
                  key={i}
                  onClick={() => setCurrentPayoutPage(i + 1)}
                  className={`size-8 p-0 ${
                    currentPayoutPage === i + 1
                      ? "bg-orange-500 text-white"
                      : "bg-transparent text-gray-700 hover:text-orange-500"
                  }`}
                >
                  {i + 1}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              onClick={() =>
                setCurrentPayoutPage((p) => Math.min(p + 1, totalPayoutPages))
              }
              disabled={currentPayoutPage === totalPayoutPages}
              className="flex w-full items-center justify-center bg-transparent sm:w-auto disabled:opacity-50"
            >
              Next
              <ChevronRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Show loading state while data is being fetched
  if (isLoading) {
    return null; // This will trigger the loading.tsx component
  }

  return (
    <>
      {/* Product Details Modal */}
      {showProductDetails && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50">
          <div
            className="absolute inset-0"
            onClick={() => setShowProductDetails(false)}
          ></div>
          <div
            className="relative h-screen w-full overflow-y-auto bg-white shadow-xl lg:w-[992px]"
            style={{
              scrollbarWidth: "none" /* Firefox */,
              msOverflowStyle: "none" /* IE and Edge */,
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none; /* Chrome, Safari, Opera */
              }
            `}</style>

            {/* Close Button */}
            <button
              onClick={() => setShowProductDetails(false)}
              className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
            >
              <X className="size-4" />
            </button>

            {/* Product Details Content */}
            <div className="p-6">
              <div className="mb-6">
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  Product Details
                </h2>
                <p className="text-gray-600">
                  Review, approve, reject, or edit product listings submitted by
                  sellers.
                </p>
              </div>

              {/* Product Image */}
              <div className="mb-8">
                <img
                  src="/images/product-backpack.png"
                  alt="Product"
                  className="h-56 w-full rounded-lg object-cover sm:h-72 lg:h-80"
                />
              </div>

              {/* Product Information */}
              <div className="space-y-6">
                <h3 className="mb-4 text-xl font-semibold text-gray-900">
                  Product Information
                </h3>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Product Name
                    </label>
                    <div className="font-medium text-gray-900">
                      Urban Explorer Backpack
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Category
                    </label>
                    <div className="text-gray-900">Backpacks</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Price
                    </label>
                    <div className="font-medium text-gray-900">$49.99</div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Seller
                    </label>
                    <div className="text-gray-900">GearUp Outfitters</div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <div className="leading-relaxed text-gray-700">
                    This product is a stylish and functional backpack designed
                    for everyday use. It features a spacious main compartment,
                    multiple pockets for organization, and adjustable straps for
                    comfort. Made from durable, water-resistant material, it's
                    perfect for school, work, or travel.
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-col justify-end gap-4 sm:flex-row">
                <button
                  className="h-14 w-full bg-gray-100 font-medium text-orange-500 hover:bg-gray-200 sm:w-[170px]"
                  style={{ borderRadius: "50px" }}
                  onClick={() => {
                    setShowProductDetails(false);
                    setShowRejectionModal(true);
                  }}
                >
                  Reject
                </button>
                <button
                  className="h-14 w-full bg-orange-500 font-medium text-white hover:bg-orange-600 sm:w-[170px]"
                  style={{ borderRadius: "50px" }}
                  onClick={() => {
                    setShowProductDetails(false);
                    setShowApprovalModal(true);
                  }}
                >
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reported Item Details Modal */}
      {showReportedItemDetails && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50">
          <div
            className="absolute inset-0"
            onClick={() => setShowReportedItemDetails(false)}
          ></div>
          <div
            className="relative h-screen w-full overflow-y-auto bg-white shadow-xl lg:w-[992px]"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {/* Close Button */}
            <button
              onClick={() => setShowReportedItemDetails(false)}
              className="absolute right-6 top-6 z-10 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
            >
              <X className="size-4" />
            </button>

            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="mb-8">
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  Reported Item
                </h2>
                <p className="text-gray-600">
                  Review, approve, reject, or edit product listings submitted by
                  sellers.
                </p>
              </div>

              {/* Product Image */}
              <div className="mb-8">
                <img
                  src="/images/reported-water-bottle-banner.png"
                  alt="Reported Product"
                  className="h-40 w-full rounded-lg object-cover sm:h-48"
                />
              </div>

              {/* Product Information */}
              <div className="mb-8">
                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  Reported Item
                </h3>
                <h4 className="mb-2 text-lg font-semibold text-gray-900">
                  Product: Eco-Friendly Water Bottle
                </h4>
                <p className="mb-6 text-gray-600">
                  A reusable water bottle made from sustainable materials,
                  designed for everyday use.
                </p>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div>
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Product Name
                    </h5>
                    <p className="text-gray-900">Eco Friendly Water Bottle</p>
                  </div>
                  <div>
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Reporter Name
                    </h5>
                    <p className="text-gray-900">Reporter Name</p>
                  </div>
                  <div>
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Reporter_ID
                    </h5>
                    <p className="text-gray-900">1029384</p>
                  </div>
                  <div>
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Report Date
                    </h5>
                    <p className="text-gray-900">12-04-2025</p>
                  </div>
                  <div className="lg:col-span-2">
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Description
                    </h5>
                    <p className="text-gray-900">
                      The reporter stated that the product description contains
                      misleading information about the materials used.
                    </p>
                  </div>
                  <div>
                    <h5 className="mb-1 text-sm font-medium text-gray-500">
                      Seller
                    </h5>
                    <p className="text-gray-900">GearUp Outfitters</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-12 flex flex-col justify-end gap-4 sm:flex-row">
                <button
                  className="h-14 w-full bg-gray-100 font-medium text-orange-500 hover:bg-gray-200 sm:w-[170px]"
                  style={{ borderRadius: "50px" }}
                  onClick={() => {
                    setShowReportedItemDetails(false);
                    setShowReportedItemRejectionModal(true);
                  }}
                >
                  Cancel
                </button>
                <button
                  className="h-14 w-full bg-orange-500 font-medium text-white hover:bg-orange-600 sm:w-[170px]"
                  style={{ borderRadius: "50px" }}
                  onClick={() => {
                    setShowReportedItemDetails(false);
                    setShowReportedItemApprovalModal(true);
                  }}
                >
                  Remove Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showReportedItemApprovalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative mx-4 w-[90%] max-w-md rounded-lg bg-white p-8 sm:w-full">
            {/* Close Button */}
            <button
              onClick={() => setShowReportedItemApprovalModal(false)}
              className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
            >
              <X className="size-4" />
            </button>

            {/* Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex size-20 items-center justify-center rounded-full bg-orange-100">
                <Check className="size-8 text-orange-500" />
              </div>
            </div>

            {/* Content */}
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Approved
              </h2>
              <p className="text-gray-600">
                The Product has been reported.
                <br />
                The seller will be notified shortly.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                className="flex-1 rounded-full px-6 py-3 font-medium"
                style={{ backgroundColor: "#fff4ec", color: "#ea580c" }}
                onClick={() => setShowReportedItemApprovalModal(false)}
              >
                Undo
              </button>
              <button
                className="flex-1 rounded-full bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
                onClick={() => setShowReportedItemApprovalModal(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showReportedItemRejectionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative mx-4 w-[90%] max-w-md rounded-lg bg-white p-8 sm:w-full">
            {/* Close Button */}
            <button
              onClick={() => setShowReportedItemRejectionModal(false)}
              className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
            >
              <X className="size-4" />
            </button>

            {/* Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex size-20 items-center justify-center rounded-full bg-orange-100">
                <X className="size-8 text-orange-500" />
              </div>
            </div>

            {/* Content */}
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Rejected
              </h2>
              <p className="text-gray-600">
                The Product report has been rejected.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                className="flex-1 rounded-full px-6 py-3 font-medium"
                style={{ backgroundColor: "#fff4ec", color: "#ea580c" }}
                onClick={() => setShowReportedItemRejectionModal(false)}
              >
                Undo
              </button>
              <button
                className="flex-1 rounded-full bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
                onClick={() => setShowReportedItemRejectionModal(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 max-h-[90vh] w-[95%] max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl dark:bg-[#101010] dark:text-white sm:w-full">
            {/* Header */}
            <div className="border-b p-6 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Manage Categories</h2>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Add / Edit Category Modal
                  </p>
                </div>
                <button
                  onClick={() => setShowCategoryModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <svg
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* 🔶 Banner Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  Banner Image
                </label>

                <div className="relative w-full group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) =>
                          setFormDataCategories((prev) => ({
                            ...prev,
                            banner: ev.target?.result as string,
                          }));
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  />

                  <img
                    src={
                      formDataCategories.banner || "/images/category-banner.png"
                    }
                    alt="Banner Preview"
                    className={`h-40 w-full rounded-lg object-cover sm:h-48 border ${
                      errors.banner
                        ? "border-red-500"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-lg z-0">
                    <span className="text-sm font-medium">Click to Upload</span>
                  </div>
                </div>
              </div>

              {/* 🔶 Form Fields */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Details</h3>

                {/* Category Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Category Name
                  </label>
                  <input
                    type="text"
                    value={formDataCategories.name}
                    onChange={(e) =>
                      setFormDataCategories({
                        ...formDataCategories,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter category name"
                    className={`w-full rounded-lg border px-4 py-3 focus:ring-2 focus:ring-orange-500 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Description
                  </label>
                  <textarea
                    value={formDataCategories.description}
                    onChange={(e) =>
                      setFormDataCategories({
                        ...formDataCategories,
                        description: e.target.value,
                      })
                    }
                    placeholder="Description here..."
                    rows={4}
                    className={`w-full resize-none rounded-lg border px-4 py-3 focus:ring-2 focus:ring-orange-500 ${
                      errors.description ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                </div>

                {/* Parent + Status */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Parent Category
                    </label>
                    <select
                      value={formDataCategories.parent}
                      onChange={(e) =>
                        setFormDataCategories({
                          ...formDataCategories,
                          parent: e.target.value,
                        })
                      }
                      className={`w-full rounded-lg border bg-white px-4 py-3 focus:ring-2 focus:ring-orange-500 ${
                        errors.parent ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select category</option>
                      <option>Electronics</option>
                      <option>Fashion</option>
                      <option>Home & Kitchen</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Active / Hidden
                    </label>
                    <select
                      value={formDataCategories.status}
                      onChange={(e) =>
                        setFormDataCategories({
                          ...formDataCategories,
                          status: e.target.value,
                        })
                      }
                      className={`w-full rounded-lg border bg-white px-4 py-3 focus:ring-2 focus:ring-orange-500 ${
                        errors.status ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <option value="">Select</option>
                      <option>Active</option>
                      <option>Hidden</option>
                    </select>
                  </div>
                </div>

                {/* Existing Categories */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Existing Categories
                  </label>
                  <select
                    value={formDataCategories.existing}
                    onChange={(e) =>
                      setFormDataCategories({
                        ...formDataCategories,
                        existing: e.target.value,
                      })
                    }
                    className={`w-full rounded-lg border bg-white px-4 py-3 focus:ring-2 focus:ring-orange-500 ${
                      errors.existing ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select category</option>
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home & Kitchen</option>
                    <option>Beauty & Personal Care</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col justify-end gap-4 border-t p-6 sm:flex-row dark:border-gray-700">
              <button
                className="w-full rounded-full bg-gray-100 px-6 py-3 font-medium text-orange-500 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 sm:w-auto"
                onClick={() => setShowCategoryModal(false)}
              >
                Cancel
              </button>

              <button
                className="w-full rounded-full bg-orange-500 px-8 py-3 font-medium text-white hover:bg-orange-600 sm:w-auto"
                onClick={() => {
                  const newErrors: Record<string, boolean> = {};
                  if (!formDataCategories.banner) newErrors.banner = true;
                  if (!formDataCategories.name.trim()) newErrors.name = true;
                  if (!formDataCategories.description.trim())
                    newErrors.description = true;
                  if (!formDataCategories.parent.trim())
                    newErrors.parent = true;
                  if (!formDataCategories.status.trim())
                    newErrors.status = true;
                  if (!formDataCategories.existing.trim())
                    newErrors.existing = true;

                  setErrors(newErrors);

                  if (Object.keys(newErrors).length === 0) {
                    setShowCategoryModal(false);
                    setShowCategorySaveSuccess(true);
                  }
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Save Success Modal */}
      {showCategorySaveSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative mx-4 w-[90%] max-w-md rounded-2xl bg-white p-8 sm:w-full">
            {/* Close Button */}
            <button
              className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
              onClick={() => setShowCategorySaveSuccess(false)}
            >
              <X className="size-4" />
            </button>

            {/* Success Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex size-20 items-center justify-center rounded-full bg-orange-100">
                <Check className="size-10 text-orange-500" />
              </div>
            </div>

            {/* Content */}
            <div className="mb-8 text-center">
              <h2 className="mb-2 text-2xl font-bold text-black">
                Successfully Saved
              </h2>
              <p className="text-gray-600">The Product has been saved.</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                className="flex-1 rounded-full bg-orange-100 py-3 font-medium text-orange-500 hover:bg-orange-200"
                onClick={() => setShowCategorySaveSuccess(false)}
              >
                Undo
              </button>
              <button
                className="flex-1 rounded-full bg-orange-500 py-3 font-medium text-white hover:bg-orange-600"
                onClick={() => setShowCategorySaveSuccess(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* support and help models */}

      <div
        className={`flex bg-gray-50 ${
          showLogoutModal || showUserProfile || showProductDetails
            ? "backdrop-blur"
            : ""
        } min-h-screen w-full lg:min-h-[1343px]`}
      >
        {/* Sidebar */}
        <div className="relative hidden border-r bg-white shadow-sm lg:block lg:h-[1343px] lg:w-[240px]">
          <div className="flex items-center justify-center p-2 lg:p-6">
            {/* (Removed) Mobile menu button from sidebar header so it appears in the top-right header instead */}
            {/* Desktop logo */}
            <img
              src="/images/logo.png"
              alt="SoukLoop"
              className="h-8 mr-[100px] "
            />
          </div>

          {/* Nav */}
          <nav
            className="hidden space-y-1 px-4 lg:block"
            style={{ width: "208px", height: "612px" }}
          >
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className={`flex cursor-pointer items-center px-3 py-2.5 text-sm transition-colors ${
                  activeNavItem === item.label
                    ? "bg-orange-500 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                style={{ width: "208px", height: "52px", borderRadius: "16px" }}
                onClick={() => {
                  if (item.label === "Help Line") {
                    // open modal, do NOT change nav
                    setShowHelpLineModal(true);
                    return;
                  }
                  // normal nav
                  setActiveNavItem(item.label);

                  // reset support UI whenever leaving Support Tickets
                  if (item.label !== "Support Tickets") {
                    setShowTicketDetail(false);
                    setSelectedTicket(null);
                    setShowReplyInterface(false);
                  }

                  // reset Seller details when leaving that section
                  if (item.label !== "Seller Verification") {
                    setShowSellerDetails(false);
                    setSelectedSeller(null);
                  }
                }}
              >
                <img
                  src={item.icon || "/placeholder.svg"}
                  alt=""
                  className="mr-3 size-4"
                />
                {item.label}
              </div>
            ))}
          </nav>

          {/* Logout button (desktop) */}
          <div className="absolute bottom-0 left-4 mb-4 hidden lg:block">
            <div
              className="flex cursor-pointer items-center bg-gray-50 px-3 py-2.5 text-sm text-orange-500 transition-colors hover:bg-gray-100"
              style={{ width: "208px", height: "52px", borderRadius: "16px" }}
              onClick={() => setShowLogoutModal(true)}
            >
              <LogOut className="mr-3 size-4" />
              <span>Log out</span>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-64 overflow-y-auto bg-white p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <img src="/logo.png" alt="SoukLoop" className="h-10 w-auto" />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-full p-1 hover:bg-gray-100"
                >
                  <X className="size-6" />
                </button>
              </div>

              <nav className="space-y-1">
                {sidebarItems.map((item, index) => (
                  <div
                    key={index}
                    className={`flex cursor-pointer items-center px-3 py-2.5 text-sm transition-colors ${
                      activeNavItem === item.label
                        ? "bg-orange-500 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    style={{ borderRadius: "16px" }}
                    onClick={() => {
                      if (item.label === "Help Line") {
                        setShowHelpLineModal(true);
                      } else {
                        setActiveNavItem(item.label);
                        // reset support UI when leaving Support
                        if (item.label !== "Support Tickets") {
                          setShowTicketDetail(false);
                          setSelectedTicket(null);
                          setShowReplyInterface(false);
                        }
                        // reset Seller details when leaving
                        if (item.label !== "Seller Verification") {
                          setShowSellerDetails(false);
                          setSelectedSeller(null);
                        }
                      }
                      setMobileNavOpen(false);
                    }}
                  >
                    <img
                      src={item.icon || "/placeholder.svg"}
                      alt=""
                      className="mr-3 size-4"
                    />
                    {item.label}
                  </div>
                ))}
              </nav>

              <div className="mt-6">
                <button
                  onClick={() => {
                    setMobileNavOpen(false);
                    setShowLogoutModal(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-[16px] bg-gray-50 px-4 py-2.5 text-sm text-orange-500 hover:bg-gray-100"
                >
                  <LogOut className="size-4" />
                  Log out
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="lg:w/[1200px] min-w-0 flex-1 lg:h-[1343px]">
          <header className="border-b bg-white px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex min-w-0 items-center gap-2">
                <h1 className="truncate text-base font-medium text-gray-600 sm:text-lg">
                  Admin Dashboard
                </h1>
              </div>

              <div className="flex items-center space-x-3 sm:space-x-4">
                {/* Notifications */}
                <img
                  src="/images/notification-bell.png"
                  alt="Notifications"
                  className="size-7"
                />

                {/* Profile */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className="flex cursor-pointer items-center space-x-2">
                      <Avatar className="size-8">
                        <img
                          src="/icons/admin-avatar.png"
                          alt="Admin"
                          className="size-8 rounded-full"
                        />
                      </Avatar>
                      <span className="hidden text-sm font-medium sm:inline">
                        Admin
                      </span>
                      <ChevronDown className="hidden size-4 sm:inline" />
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {/* <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem> */}
                    <DropdownMenuItem onClick={() => setShowLogoutModal(true)}>
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Mobile-only menu trigger */}
                <button
                  type="button"
                  aria-label="Open menu"
                  aria-controls="mobile-drawer"
                  aria-expanded={mobileNavOpen ? "true" : "false"}
                  onClick={() => setMobileNavOpen(true)}
                  className="rounded-full p-2 transition hover:bg-gray-100 active:bg-gray-200 sm:hidden"
                >
                  ☰{" "}
                </button>
              </div>
            </div>
          </header>

          <div className="w-full lg:h-[1343px] lg:w-[1180px]">
            {activeNavItem === "Dashboard" && renderDashboard()}
            {activeNavItem === "User Management" && renderUserManagement()}
            {activeNavItem === "Seller Verification" &&
              !showSellerDetails &&
              renderSellerVerification()}
            {activeNavItem === "Seller Verification" &&
              showSellerDetails &&
              renderSellerVerificationDetails()}
            {activeNavItem === "Product Approval/ Moderation" &&
              renderProductApprovalModeration()}
            {activeNavItem === "Reported Items" && renderReportedItems()}
            {activeNavItem === "Category Management" &&
              renderCategoryManagement()}
            {activeNavItem === "Banner/Promotions Management" &&
              renderBannerPromotionsManagement()}
            {activeNavItem === "Transactions & Payouts" &&
              renderTransactionsPayouts()}
            {activeNavItem === "System Settings" && renderSystemSettings()}
            {activeNavItem === "Support Tickets" && (
              <>
                {!showTicketDetail ? (
                  renderSupportTickets()
                ) : (
                  <>
                    {renderTicketDetail()}
                    {showReplyInterface && renderReplyInterface()}
                  </>
                )}
              </>
            )}
          </div>

          {/* Global Modals */}
          {renderHelpLineModal()}

          {/* Assign Modal */}
          {showAssignModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setShowAssignModal(false)}
              />
              <div
                className="relative bg-white shadow-xl"
                style={{
                  width: "437px",
                  height: "652px",
                  borderRadius: "16px",
                }}
              >
                <div className="flex items-center justify-between border-b p-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Available Supporter
                  </h2>
                  <button
                    onClick={() => setShowAssignModal(false)}
                    className="flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search"
                      className="h-[52px] w-[373px] rounded-[8px] border border-gray-200 py-3 pl-10 pr-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div
                  className="space-y-4 overflow-y-auto p-6"
                  style={{ maxHeight: "400px" }}
                >
                  {supporters.map((supporter) => (
                    <div
                      key={supporter.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={supporter.avatar || "/placeholder.svg"}
                          alt={supporter.name}
                          className="size-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-medium text-gray-900">
                            {supporter.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {supporter.team}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setShowAssignModal(false);
                          setShowTaskAssignedModal(true);
                        }}
                        className="bg-orange-100 font-medium text-orange-600 transition-colors hover:bg-orange-200"
                        style={{
                          width: "120px",
                          height: "42px",
                          borderRadius: "8px",
                        }}
                      >
                        Assign
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Task Assigned Modal */}
          {showTaskAssignedModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setShowTaskAssignedModal(false)}
              />
              <div
                className="relative flex flex-col items-center justify-center bg-white p-8 shadow-xl"
                style={{
                  width: "500px",
                  height: "400px",
                  borderRadius: "16px",
                }}
              >
                <button
                  onClick={() => setShowTaskAssignedModal(false)}
                  className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                >
                  <X className="size-4" />
                </button>

                <div className="mb-6 flex size-20 items-center justify-center rounded-full">
                  <img
                    src="/checkmark-icon.png"
                    alt="Success"
                    className="size-20"
                  />
                </div>

                <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">
                  Task Assigned
                </h2>
                <p className="mb-8 max-w-sm text-center text-gray-600">
                  Task has been successfully transferred and is now under the
                  assigned user's responsibility.
                </p>

                <button
                  onClick={() => setShowTaskAssignedModal(false)}
                  className="h-14 w-[436px] rounded-[28px] bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600"
                >
                  Done
                </button>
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

          {/* User Profile Modal */}
          {showUserProfile && selectedUser && (
            <div className="fixed inset-0 z-50">
              <div
                className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setShowUserProfile(false)}
              />
              <div className="absolute right-0 top-0 w-full bg-white shadow-xl h-[1200px] lg:h-[1343px] lg:w-[761px]">
                <button
                  onClick={() => setShowUserProfile(false)}
                  className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                >
                  <X className="size-5" />
                </button>
                <div className="relative">
                  <img
                    src="/images/user-banner-gradient.png"
                    alt="Banner"
                    className="w-full object-cover"
                    style={{ height: "260px" }}
                  />
                  <div className="absolute -bottom-16 left-6 sm:-bottom-20 sm:left-8">
                    <img
                      src="/images/user-profile-large.png"
                      alt={selectedUser.name}
                      className="rounded-full border-4 border-white object-cover"
                      style={{ width: "120px", height: "120px" }}
                    />
                  </div>
                </div>
                <div className="px-6 pt-24 sm:px-8 sm:pt-28">
                  <h1 className="mb-2 text-2xl font-bold text-gray-900">
                    {selectedUser.name}
                  </h1>
                  <div className="mb-4">
                    <span className="text-sm font-medium text-orange-500">
                      Seller
                    </span>
                  </div>
                  <div className="mb-6 space-y-2">
                    <p className="text-gray-600">{selectedUser.email}</p>
                    <p className="text-gray-600">+11 -12345- 6759</p>
                  </div>
                  <div className="mb-8 flex items-center space-x-6">
                    <div>
                      <span className="font-semibold text-gray-900">4</span>
                      <span className="ml-1 text-gray-600">Followers</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">12</span>
                      <span className="ml-1 text-gray-600">Following</span>
                    </div>
                  </div>
                  <div className="mb-6">
                    <h2 className="mb-4 text-lg font-semibold text-gray-900">
                      User_Name_Shop
                    </h2>
                    <div className="mb-4 space-y-2">
                      <p className="text-gray-600">
                        <span className="text-gray-900">Sign-up Date:</span> 12
                        Jul 2024
                      </p>
                      <p className="text-gray-600">
                        <span className="text-gray-900">Last Login:</span> 04
                        Aug 2025, 11:34 AM
                      </p>
                    </div>
                    <span
                      className="inline-flex items-center justify-center bg-green-100 text-xs font-medium text-green-800"
                      style={{
                        width: "128px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      Active Seller
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success Notification (unchanged for desktop; no structure added) */}
          {/* {activeNavItem === "User Management" && (
            <div
              className="fixed bottom-6 right-6 flex items-center space-x-3 p-4 shadow-lg"
              style={{
                width: "400px",
                height: "108px",
                borderRadius: "16px",
                backgroundColor: "#ffe4d4",
              }}
            >
              <img
                src="/icons/tick-icon.png"
                alt="Success"
                style={{ width: "40px", height: "40px" }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {'"Steve Lauda" details updated'}
                </p>
                <div className="mt-1 flex items-center space-x-4">
                  <button className="text-sm text-orange-500 hover:text-orange-600">
                    Undo
                  </button>
                  <button className="text-sm text-gray-600 hover:text-gray-700">
                    View Profile
                  </button>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <img
                  src="/icons/cross-icon.png"
                  alt="Close"
                  style={{ width: "40px", height: "40px" }}
                />
              </button>
            </div>
          )} */}

          {/* Approval Modal */}
          {showApprovalModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setShowApprovalModal(false)}
              />
              <div
                className="relative flex w-[90%] flex-col items-center justify-center bg-white p-8 shadow-xl sm:w-[500px]"
                style={{ height: "auto", borderRadius: "16px" }}
              >
                <button
                  onClick={() => setShowApprovalModal(false)}
                  className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                >
                  <X className="size-4" />
                </button>
                <img
                  src="/icons/approve-icon-large.png"
                  alt="Approved"
                  className="mb-6 size-20"
                />
                <h2 className="mb-4 text-center text-4xl font-bold text-gray-900">
                  Approved
                </h2>
                <p className="mb-8 text-center text-gray-600">
                  {activeNavItem === "Product Approval/ Moderation"
                    ? "The Product has been approved."
                    : "The Seller Verification has been approved."}
                  <br />
                  The seller will be notified shortly.
                </p>
                <div className="flex w-full flex-col gap-4 sm:flex-row">
                  <button
                    onClick={() => setShowApprovalModal(false)}
                    className="h-14 w-full font-medium text-orange-500 transition-colors hover:opacity-80 sm:w-[212px]"
                    style={{ borderRadius: "50px", backgroundColor: "#fff4ec" }}
                  >
                    Undo
                  </button>
                  <button
                    onClick={() => setShowApprovalModal(false)}
                    className="h-14 w-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:w-[212px]"
                    style={{ borderRadius: "50px" }}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Rejection Modal */}
          {showRejectionModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
                onClick={() => setShowRejectionModal(false)}
              />
              <div
                className="relative flex w-[90%] flex-col items-center justify-center bg-white p-8 shadow-xl sm:w-[500px]"
                style={{ height: "auto", borderRadius: "16px" }}
              >
                <button
                  onClick={() => setShowRejectionModal(false)}
                  className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
                >
                  <X className="size-4" />
                </button>
                <img
                  src="/icons/reject-icon.png"
                  alt="Rejected"
                  className="mb-6 size-20"
                />
                <h2 className="mb-4 text-center text-4xl font-bold text-gray-900">
                  Rejected
                </h2>
                <p className="mb-8 text-center text-gray-600">
                  {activeNavItem === "Product Approval/ Moderation"
                    ? "The Product has been rejected."
                    : "The Seller Verification has been rejected."}
                  <br />
                  The seller will be notified shortly.
                </p>
                <div className="flex w-full flex-col gap-4 sm:flex-row">
                  <button
                    onClick={() => setShowRejectionModal(false)}
                    className="h-14 w-full font-medium text-orange-500 transition-colors hover:opacity-80 sm:w-[212px]"
                    style={{ borderRadius: "50px", backgroundColor: "#fff4ec" }}
                  >
                    Undo
                  </button>
                  <button
                    onClick={() => setShowRejectionModal(false)}
                    className="h-14 w-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:w-[212px]"
                    style={{ borderRadius: "50px" }}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
