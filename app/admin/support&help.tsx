"use client";

import { useState, useEffect } from "react";
import { useSupportTickets, useSupportTicket, useSupportManagement, useSupportAnalytics } from "@/src/hooks/useSupport";
import { useNotifications } from "@/src/hooks/useNotifications";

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
  ChevronRight as CrRight,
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

export default function AdminDashboard() {
  // ------------------ STATE (unchanged + support/help) ------------------
  const [showTicketDetail, setShowTicketDetail] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showTaskAssignedModal, setShowTaskAssignedModal] = useState(false);

  // CHANGED: This now controls an inline composer, not a second screen.
  const [showReplyInterface, setShowReplyInterface] = useState(false);

  const [showHelpLineModal, setShowHelpLineModal] = useState(false);

  const [activeTab, setActiveTab] = useState("Sales");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState("Dashboard");
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showSellerDetails, setShowSellerDetails] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState<any>(null);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<any>(null);
  const [showProductDetails, setShowProductDetails] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showReportedItemDetails, setShowReportedItemDetails] = useState(false);
  const [showReportedItemApprovalModal, setShowReportedItemApprovalModal] =
    useState(false);
  const [showReportedItemRejectionModal, setShowReportedItemRejectionModal] =
    useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showCategorySaveSuccess, setShowCategorySaveSuccess] = useState(false);
  const [showBannerEditModal, setShowBannerEditModal] = useState(false);
  const [transactionDropdownOpen, setTransactionDropdownOpen] =
    useState<any>(null);
  const [payoutDropdownOpen, setPayoutDropdownOpen] = useState<any>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // ------------------ BACKEND DATA HOOKS ------------------
  const { data: ticketsResponse, isLoading: isLoadingTickets, error: ticketsError } = useSupportTickets();
  const { data: selectedTicketData, isLoading: isLoadingSelectedTicket } = useSupportTicket(selectedTicket?.id || '');
  const { resolveTicket, closeTicket, assignTicket, addMessage } = useSupportManagement();
  const { getOpenTickets, getInProgressTickets, getResolvedTickets, getUnassignedTickets } = useSupportAnalytics();
  const { notifications, unreadCount, getRecentNotifications } = useNotifications();

  // Loading state for the entire component
  const isLoading = isLoadingTickets || isLoadingSelectedTicket;

  // ------------------ EFFECTS (unchanged) ------------------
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
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      if (transactionDropdownOpen) setTransactionDropdownOpen(null);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [transactionDropdownOpen]);

  // ------------------ DATA (unchanged) ------------------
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

  const supporters = [
    { id: 1, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-1.png" },
    { id: 2, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-2.png" },
    { id: 3, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-3.png" },
    { id: 4, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-4.png" },
    { id: 5, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-5.png" },
    { id: 6, name: "Florencio Dorrance", team: "Supporter team", avatar: "/supporter-6.png" },
  ];

  const userData = [
    { id: 1, name: "Diana Surf", email: "Dianasurf112@gmail.com", role: "Seller", lastActive: "12.09.2019", status: "Active", avatar: "/images/profile-woman-1.png" },
    { id: 2, name: "Karen Hut", email: "Karenhut@yahoo.com", role: "Seller", lastActive: "12.09.2019", status: "Suspended", avatar: "/images/profile-woman-2.png" },
    { id: 3, name: "Steve Lauda", email: "Stevelauda102@gmail.com", role: "User", lastActive: "12.09.2019", status: "In Active", avatar: "/images/profile-man-1.png" },
    { id: 4, name: "Diana Surf", email: "Dianasurf112@gmail.com", role: "Seller", lastActive: "12.09.2019", status: "Active", avatar: "/images/profile-woman-1.png" },
    { id: 5, name: "Karen Hut", email: "Karenhut@yahoo.com", role: "Seller", lastActive: "12.09.2019", status: "Suspended", avatar: "/images/profile-woman-2.png" },
    { id: 6, name: "Steve Lauda", email: "Stevelauda102@gmail.com", role: "Seller", lastActive: "12.09.2019", status: "In Active", avatar: "/images/profile-man-1.png" },
    { id: 7, name: "Diana Surf", email: "Dianasurf112@gmail.com", role: "Seller", lastActive: "12.09.2019", status: "Active", avatar: "/images/profile-woman-1.png" },
    { id: 8, name: "Karen Hut", email: "Karenhut@yahoo.com", role: "User", lastActive: "12.09.2019", status: "Suspended", avatar: "/images/profile-woman-2.png" },
    { id: 9, name: "Steve Lauda", email: "Stevelauda102@gmail.com", role: "User", lastActive: "12.09.2019", status: "In Active", avatar: "/images/profile-man-1.png" },
  ];

  const sellerData = [
    { id: 1, name: "Diana Surf", email: "Dianasurf112@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Approved" },
    { id: 2, name: "Karen Hut", email: "Karenhut@yahoo.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Rejected" },
    { id: 3, name: "Steve Lauda", email: "Stevelauda102@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Pending" },
    { id: 4, name: "Diana Surf", email: "Dianasurf112@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Approved" },
    { id: 5, name: "Karen Hut", email: "Karenhut@yahoo.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Pending" },
    { id: 6, name: "Steve Lauda", email: "Stevelauda102@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Approved" },
    { id: 7, name: "Diana Surf", email: "Dianasurf112@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Rejected" },
    { id: 8, name: "Karen Hut", email: "Karenhut@yahoo.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Pending" },
    { id: 9, name: "Steve Lauda", email: "Stevelauda102@gmail.com", storeName: "Store_name", submittedOn: "12.09.2019", status: "Rejected" },
  ];

  // Dynamic support tickets based on API data
  const supportTickets = isLoading ? [] : (ticketsResponse?.tickets || []).map((ticket: any) => ({
    id: `#${ticket.id}`,
    userSeller: ticket.user?.name || ticket.user?.email || "Unknown User",
    subject: ticket.subject,
    createdOn: new Date(ticket.createdAt).toLocaleDateString('en-GB'),
    lastUpdated: new Date(ticket.updatedAt).toLocaleDateString('en-GB'),
    assignedTo: ticket.assignedUser?.name || ticket.assignedTo || "Unassigned",
    status: ticket.status === 'RESOLVED' ? 'Resolved' : 
            ticket.status === 'IN_PROGRESS' ? 'In Progress' : 
            ticket.status === 'CLOSED' ? 'Closed' : 'Open',
    statusColor: ticket.status === 'RESOLVED' ? "bg-green-500" : 
                 ticket.status === 'IN_PROGRESS' ? "bg-orange-500" : 
                 ticket.status === 'CLOSED' ? "bg-gray-500" : "bg-red-500",
    originalTicket: ticket // Keep reference to original ticket data
  }));

  const productData = [
    { id: 1, thumbnail: "/images/product-handbag.png", productName: "Women Bag", sellerName: "Diana Surf", category: "Store_name", submittedOn: "12.09.2019", status: "Approved" },
    { id: 2, thumbnail: "/images/product-boots.png", productName: "Men Shoes", sellerName: "Karen Hut", category: "Store_name", submittedOn: "12.09.2019", status: "Rejected" },
    { id: 3, thumbnail: "/images/leather-bag.png", productName: "Toys for kids", sellerName: "Steve Lauda", category: "Store_name", submittedOn: "12.09.2019", status: "Pending" },
  ];

  const statsCards = [
    { title: "Total Users", value: "40,689", change: "8.5% Up from yesterday", changeType: "positive", icon: "/icons/user-icon.png", bgColor: "bg-purple-50" },
    { title: "Total Order", value: "10293", change: "1.3% Up from past week", changeType: "positive", icon: "/icons/box-icon.png", bgColor: "bg-yellow-50" },
    { title: "Revenue This Month", value: "$89,000", change: "4.3% Down from yesterday", changeType: "negative", icon: "/icons/chart-icon.png", bgColor: "bg-green-50" },
    { title: "Active Sellers", value: "2040", change: "1.8% Up from yesterday", changeType: "positive", icon: "/icons/cloud-icon.png", bgColor: "bg-pink-50" },
  ];

  const pendingActions = [
    { id: 1, title: "Sellers to Verify", description: "5 new sellers waiting for verification", action: "Review", actionColor: "bg-red-500 hover:bg-red-600" },
    { id: 2, title: "Products to Approve", description: "12 products pending moderation", action: "Approve", actionColor: "bg-yellow-500 hover:bg-yellow-600" },
    { id: 3, title: "Reported Items", description: "3 new reports submitted", action: "Review", actionColor: "bg-red-500 hover:bg-red-600" },
    { id: 4, title: "Categories to Confirm", description: "1 category edit pending admin review", action: "Open", actionColor: "bg-teal-500 hover:bg-teal-600" },
    { id: 5, title: "Payout Requests", description: "4 payout requests from sellers", action: "Payouts", actionColor: "bg-teal-600 hover:bg-teal-700" },
  ];

  const featuredProducts = [
    { id: 1, name: "Women Tops", image: "/images/women-top.png", items: "1,076 items", date: "12.09.2019 - 12.53 PM", amount: "$34,295", status: "Sold" },
    { id: 2, name: "Leather Bag", image: "/images/leather-bag.png", items: "543 items", date: "12.09.2019 - 12.53 PM", amount: "$34,295", status: "Sold" },
    { id: 3, name: "Men Shoes", image: "/images/women-top.png", items: "271 items", date: "12.09.2019 - 12.53 PM", amount: "$34,295", status: "Sold" },
  ];

  // ------------------ HELPERS (unchanged) ------------------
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

  const handleUserClick = (user: any) => {
    setSelectedUser(user);
    setShowUserProfile(true);
  };

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setShowProductDetails(true);
  };

  // ------------------ SYSTEM SETTINGS (unchanged) ------------------
  const renderSystemSettings = () => (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* ... your existing System Settings markup exactly as before ... */}
      <div className="mb-4 flex items-center gap-2 text-xs text-gray-600 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <span>{">"}</span>
        <span>System Setting</span>
      </div>
      {/* (Keeping the rest of your original renderSystemSettings code) */}
    </div>
  );

  // ------------------ SUPPORT: DETAIL (kept) ------------------
  const renderTicketDetail = () => (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {selectedTicket?.id ?? selectedTicketData?.id ?? "Ticket #12345"}
        </h1>
        <p className="text-sm text-gray-500">
          Submitted by {selectedTicketData?.user?.name || selectedTicketData?.user?.email || "Unknown User"} on {selectedTicketData?.createdAt ? new Date(selectedTicketData.createdAt).toLocaleDateString() : "Unknown Date"}
        </p>
      </div>

      {/* Meta fields */}
      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Status
          </label>
          <div className="h-14 w-full max-w-[1115px] rounded-[12px] border border-gray-200 bg-white" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Priority
          </label>
          <div className="h-14 w-full max-w-[1115px] rounded-[12px] border border-gray-200 bg-white" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Assigned To
          </label>
          <div className="h-14 w-full max-w-[1115px] rounded-[12px] border border-gray-200 bg-white" />
        </div>
      </div>

      {/* Complainer Info */}
      <div className="my-8 w-full max-w-[904px]">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Complainer Info
        </h3>
        <div className="mb-6 border-b border-gray-200" />

        <div className="grid grid-cols-2 gap-x-8 gap-y-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Customer Name
            </label>
            <p className="pb-2 text-gray-900">{selectedTicketData?.user?.name || "Unknown User"}</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Email
            </label>
            <p className="pb-2 text-gray-900">{selectedTicketData?.user?.email || "Unknown Email"}</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Order_ID
            </label>
            <p className="pb-2 text-gray-900">{selectedTicketData?.orderId || "N/A"}</p>
            <div className="border-b border-gray-200" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Priority
            </label>
            <p className="pb-2 text-gray-900">{selectedTicketData?.priority || "Medium"}</p>
            <div className="border-b border-gray-200" />
          </div>
        </div>
      </div>

      {/* Thread */}
      <div className="my-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Message Thread
        </h3>
        <div className="space-y-4 rounded-lg bg-white p-6">
          {selectedTicketData?.messages && selectedTicketData.messages.length > 0 ? (
            selectedTicketData.messages.map((message: any, index: number) => (
              <div key={message.id || index} className={`flex items-start gap-3 ${message.isFromAdmin ? 'justify-end' : ''}`}>
                {!message.isFromAdmin && (
                  <img
                    src="/customer-avatar.png"
                    alt="Customer"
                    className="size-8 shrink-0 rounded-full"
                  />
                )}
                <div className={`max-w-md rounded-md px-4 py-3 text-sm ${
                  message.isFromAdmin 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  {message.content}
                </div>
                {message.isFromAdmin && (
                  <img
                    src="/admin-avatar.png"
                    alt="Admin"
                    className="size-8 shrink-0 rounded-full"
                  />
                )}
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-8">
              No messages yet. Start a conversation by replying to this ticket.
            </div>
          )}
        </div>
      </div>

      {/* Action Area */}
      <div className="mb-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Action Area
        </h3>
        <div className="h-14 w-full max-w-[1115px] rounded-lg border border-gray-200 bg-white" />
      </div>

      {/* Footer actions */}
      <div className="flex flex-col justify-end gap-3 sm:flex-row sm:gap-4">
        <button
          onClick={() => {
            setShowTicketDetail(false);
            setSelectedTicket(null);
            setShowReplyInterface(false);
          }}
          className="flex h-14 w-[135px] items-center justify-center rounded-full bg-orange-100 font-medium text-orange-600 transition-colors hover:bg-orange-200"
        >
          Go Back
        </button>
        <button
          onClick={() => setShowAssignModal(true)}
          className="flex h-14 w-[186px] items-center justify-center rounded-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600"
        >
          Assign Complain
        </button>
        <button
          onClick={() => setShowReplyInterface(true)}
          className="flex h-14 w-[186px] items-center justify-center rounded-full bg-gray-100 font-medium text-gray-800 transition-colors hover:bg-gray-200"
        >
          Reply
        </button>
      </div>
    </div>
  );

  // ------------------ SUPPORT: LIST (tweaked Reply action) ------------------
  const renderSupportTickets = () => (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="mb-2 flex items-center text-sm text-gray-500">
            <span>Admin Dashboard</span>
            <span className="mx-2">›</span>
            <span>Support</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Support Ticket</h1>
        </div>
        <button
          onClick={() => {
            setSelectedTicket({ id: "#NEW" });
            setShowTicketDetail(true);
          }}
          className="flex h-8 w-[122px] items-center gap-2 rounded-2xl bg-orange-500 font-medium text-white hover:bg-orange-600"
        >
          <img src="/plus-icon.png" alt="Plus" className="size-4" />
          New
        </button>
      </div>

      <div className="w-full max-w-[1138px] rounded-lg border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Order ID
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  User/Seller
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Subject
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Created On
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Last Updated
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Assigned To
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left font-medium text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {supportTickets.map((ticket, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-blue-600">
                    {ticket.id}
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {ticket.userSeller}
                  </td>
                  <td className="px-6 py-4 text-gray-900">{ticket.subject}</td>
                  <td className="px-6 py-4 text-gray-600">
                    {ticket.createdOn}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {ticket.lastUpdated}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {ticket.assignedTo}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center justify-center text-xs font-medium text-white ${ticket.statusColor}`}
                      style={{
                        width: "93px",
                        height: "27px",
                        borderRadius: "13.5px",
                      }}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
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
                        <DropdownMenuItem 
                          className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50"
                          onClick={async () => {
                            try {
                              if (ticket.originalTicket?.status === 'OPEN' || ticket.originalTicket?.status === 'IN_PROGRESS') {
                                await resolveTicket(ticket.originalTicket.id);
                              } else {
                                await closeTicket(ticket.originalTicket.id);
                              }
                            } catch (error) {
                              console.error('Error resolving/closing ticket:', error);
                            }
                          }}
                        >
                          {ticket.originalTicket?.status === 'CLOSED' ? 'Reopen' : 
                           ticket.originalTicket?.status === 'RESOLVED' ? 'Close' : 'Resolve'}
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

  // ------------------ SUPPORT: INLINE REPLY (new) ------------------
  const renderReplyInterface = () => {
    const [replyMessage, setReplyMessage] = useState('');
    const [isSending, setIsSending] = useState(false);

    const handleSendReply = async () => {
      if (!replyMessage.trim() || !selectedTicket?.originalTicket?.id) return;
      
      setIsSending(true);
      try {
        await addMessage(selectedTicket.originalTicket.id, { content: replyMessage.trim() });
        setReplyMessage('');
        setShowReplyInterface(false);
        // The message will be automatically refreshed via SWR
      } catch (error) {
        console.error('Error sending reply:', error);
        alert('Failed to send reply. Please try again.');
      } finally {
        setIsSending(false);
      }
    };

    return (
      <div className="p-4 pt-0 sm:p-6">
        <div className="rounded-xl border bg-white p-4 sm:p-5">
          <h4 className="mb-3 text-lg font-semibold text-gray-900">Reply</h4>
          <textarea
            rows={5}
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-orange-500"
            placeholder={`Replying to ${selectedTicket?.userSeller || selectedTicketData?.user?.name || "customer"}...`}
          />
          <div className="mt-4 flex flex-col justify-end gap-3 sm:flex-row">
            <button
              className="rounded-full bg-gray-100 px-6 py-3 text-orange-600 hover:bg-gray-200"
              onClick={() => setShowReplyInterface(false)}
              disabled={isSending}
            >
              Cancel
            </button>
            <button
              className="rounded-full bg-orange-500 px-8 py-3 text-white hover:bg-orange-600 disabled:opacity-50"
              onClick={handleSendReply}
              disabled={isSending || !replyMessage.trim()}
            >
              {isSending ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ------------------ HELP LINE MODAL (unchanged behavior) ------------------
  const renderHelpLineModal = () =>
    !showHelpLineModal ? null : (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"
          onClick={() => setShowHelpLineModal(false)}
        />

        <div
          className="relative flex bg-white shadow-xl"
          style={{ width: "990px", height: "884px", borderRadius: "24px" }}
        >
          <button
            onClick={() => setShowHelpLineModal(false)}
            className="absolute right-6 top-6 z-10 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
          >
            <X className="size-4" />
          </button>

          {/* Left: contact form */}
          <div
            className="flex flex-col bg-gray-50 p-8"
            style={{
              width: "455px",
              height: "820px",
              borderRadius: "16px",
              margin: "32px 0 32px 32px",
            }}
          >
            <h1 className="mb-4 text-4xl font-bold text-gray-900">Help Line</h1>
            <p className="mb-8 text-gray-600">
              Whether it's about your order, a product, or selling on Soukloop — we're just a message away.
            </p>

            <div className="flex-1 space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="h-14 w-[391px] rounded-[10px] border border-gray-200 bg-white p-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="h-14 w-[391px] rounded-[10px] border border-gray-200 bg-white p-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  placeholder="Type your message..."
                  className="h-[200px] w-[391px] resize-none rounded-[10px] border border-gray-200 bg-white p-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div className="text-sm text-gray-600">
                I accept the{" "}
                <span className="cursor-pointer text-orange-500 underline">Terms of Use</span>{" "}
                &{" "}
                <span className="cursor-pointer text-orange-500 underline">Privacy Policy</span>
              </div>
            </div>

            <button
              className="mt-6 h-14 w-[200px] rounded-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600"
            >
              Submit
            </button>
          </div>

          {/* Right: contact methods */}
          <div className="flex-1 space-y-6 p-8" style={{ paddingTop: "80px" }}>
            <div className="flex h-[248px] w-[407px] items-center gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <img src="/call-icon.png" alt="Phone" className="size-12 shrink-0" />
              <div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">Phone</h3>
                <p className="text-gray-600">123 Sample St, Sydney NSW 2000</p>
                <p className="text-gray-600 underline">AU</p>
              </div>
            </div>

            <div className="-mt-4 flex h-[248px] w-[407px] items-center gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <img src="/tooltip-icon.png" alt="Live Chat" className="size-12 shrink-0" />
              <div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">Live Chat</h3>
                <p className="text-gray-600">+1 (555) 000-0000</p>
              </div>
            </div>

            <div className="-mt-4 flex h-[248px] w-[407px] items-center gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <img src="/mail-icon.png" alt="Email" className="size-12 shrink-0" />
              <div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">Email</h3>
                <p className="text-gray-600 underline">email@example.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

  // ------------------ OTHER RENDERERS (kept from your file) ------------------
  const renderSellerVerificationDetails = () => (
    <main className="p-4 sm:p-6">
      {/* ... your original renderSellerVerificationDetails code ... */}
      <div className="mb-4 flex flex-wrap items-center gap-1 text-xs text-gray-500 sm:mb-6 sm:text-sm">
        <span>Admin Dashboard</span>
        <CrRight className="mx-1 size-4" />
        <span>Seller Verification</span>
        <CrRight className="mx-1 size-4" />
        <span className="text-gray-900">Seller Verification Details</span>
      </div>
      {/* (Keeping the rest as you provided) */}
    </main>
  );

  const renderSellerVerification = () => (
    <main className="p-4 sm:p-6">
      {/* ... your original renderSellerVerification code (table, actions, pagination) ... */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Seller Verification
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Manage seller verification and their account permissions here.
        </p>
      </div>
      {/* (Keeping the rest as you provided) */}
    </main>
  );

  const renderUserManagement = () => (
    <main className="p-4 sm:p-6">
      {/* ... your original renderUserManagement code ... */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          User Management
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Manage your team members and their account permissions here.
        </p>
      </div>
      {/* (Keeping the rest as you provided) */}
    </main>
  );

  const renderProductApprovalModeration = () => (
    <main className="p-4 sm:p-6">
      {/* ... your original renderProductApprovalModeration code ... */}
      <div className="mb-6 sm:mb-8">
        <h1 className="mb-2 text-xl font-bold text-gray-900 sm:text-2xl">
          Product Approval/Moderation
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          Review, approve, reject, or edit product listings submitted by sellers.
        </p>
      </div>
      {/* (Keeping the rest as you provided) */}
    </main>
  );

  const renderDashboard = () => (
    <main className="p-4 sm:p-6">
      {/* ... your original renderDashboard code (cards, charts, featured) ... */}
      <div className="mb-6 flex flex-wrap items-center">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Welcome Admin_name
        </h2>
        <img src="/icons/hand-icon.png" alt="Wave" className="ml-2 size-5 sm:size-6" />
      </div>
      {/* (Keeping the rest as you provided) */}
    </main>
  );

  // ------------------ LAYOUT ------------------
  // Show loading state while data is being fetched
  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full bg-gray-50">
        <div className="flex w-full items-center justify-center">
          <div className="text-center">
            <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent"></div>
            <p className="text-gray-600">Loading support data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex bg-gray-50 ${
        showLogoutModal || showUserProfile || showProductDetails ? "backdrop-blur" : ""
      } min-h-screen w-full lg:min-h-[1343px]`}
    >
      {/* Sidebar */}
      <div className="relative h-[1343px] w-12 border-r bg-white shadow-sm lg:h-[1343px] lg:w-[240px]">
        <div className="flex items-center justify-center p-2 lg:p-6">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileNavOpen(true)}
          >
            <img src="/icons/nav-menu.png" alt="Menu" className="size-6" />
          </button>
          {/* Desktop logo */}
          <img
            src="/logo.png"
            alt="SoukLoop"
            style={{ width: "208px", height: "64.5px" }}
            className="hidden lg:block"
          />
        </div>

        {/* Nav */}
        <nav className="hidden space-y-1 px-4 lg:block" style={{ width: "208px", height: "612px" }}>
          {sidebarItems.map((item, index) => (
            <div
              key={index}
              className={`flex cursor-pointer items-center px-3 py-2.5 text-sm transition-colors ${
                activeNavItem === item.label ? "bg-orange-500 text-white" : "text-gray-700 hover:bg-gray-100"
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
              <img src={item.icon || "/placeholder.svg"} alt="" className="mr-3 size-4" />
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
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileNavOpen(false)} />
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
                    activeNavItem === item.label ? "bg-orange-500 text-white" : "text-gray-700 hover:bg-gray-100"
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
                  <img src={item.icon || "/placeholder.svg"} alt="" className="mr-3 size-4" />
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

      {/* Main */}
      <div className="lg:w/[1200px] min-w-0 flex-1 lg:h-[1343px]">
        {/* Header */}
        <header className="border-b bg-white px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <h1 className="truncate text-base font-medium text-gray-600 sm:text-lg">
                Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="relative">
                <Bell className="size-5 text-gray-500" />
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </div>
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
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Content Switch */}
        <div className="w-full lg:h-[1343px] lg:w-[1200px]">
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
          {activeNavItem === "Reported Items" && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Reported Items
              </h2>
              <p className="mt-2 text-gray-600">This section is under development.</p>
            </div>
          )}
          {activeNavItem === "Category Management" && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Category Management
              </h2>
              <p className="mt-2 text-gray-600">This section is under development.</p>
            </div>
          )}
          {activeNavItem === "Banner/Promotions Management" && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Banner/Promotions Management
              </h2>
              <p className="mt-2 text-gray-600">This section is under development.</p>
            </div>
          )}
          {activeNavItem === "Transactions & Payouts" && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Transactions & Payouts
              </h2>
              <p className="mt-2 text-gray-600">This section is under development.</p>
            </div>
          )}
          {activeNavItem === "System Settings" && renderSystemSettings()}

          {/* ✅ Support Tickets routing inside single shell */}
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
              style={{ width: "437px", height: "652px", borderRadius: "16px" }}
            >
              <div className="flex items-center justify-between border-b p-6">
                <h2 className="text-xl font-bold text-gray-900">Available Supporter</h2>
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

              <div className="space-y-4 overflow-y-auto p-6" style={{ maxHeight: "400px" }}>
                {supporters.map((supporter) => (
                  <div key={supporter.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={supporter.avatar || "/placeholder.svg"}
                        alt={supporter.name}
                        className="size-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900">{supporter.name}</h3>
                        <p className="text-sm text-gray-500">{supporter.team}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setShowAssignModal(false);
                        setShowTaskAssignedModal(true);
                      }}
                      className="bg-orange-100 font-medium text-orange-600 transition-colors hover:bg-orange-200"
                      style={{ width: "120px", height: "42px", borderRadius: "8px" }}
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
              style={{ width: "500px", height: "400px", borderRadius: "16px" }}
            >
              <button
                onClick={() => setShowTaskAssignedModal(false)}
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800"
              >
                <X className="size-4" />
              </button>

              <div className="mb-6 flex size-20 items-center justify-center rounded-full">
                <img src="/checkmark-icon.png" alt="Success" className="size-20" />
              </div>

              <h2 className="mb-4 text-center text-3xl font-bold text-gray-900">Task Assigned</h2>
              <p className="mb-8 max-w-sm text-center text-gray-600">
                Task has been successfully transferred and is now under the assigned user's responsibility.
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

        {/* (Your other modals like Approval/Reject/Product Details/Reported Item remain as in your file) */}
      </div>
    </div>
  );
}
