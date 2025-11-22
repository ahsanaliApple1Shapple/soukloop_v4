import { useState } from "react";

interface SellerHeaderProps {
  setActiveSection: (section: string) => void;
  setSidebarOpen: (open: boolean) => void;
  setShowLogoutModal: (show: boolean) => void;
  setCurrentView: (view: string) => void;
}

export const SellerHeader = ({
  setActiveSection,
  setSidebarOpen,
  setShowLogoutModal,
  setCurrentView,
}: SellerHeaderProps) => {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  return (
    <header className="relative flex items-center justify-between border-b bg-white p-4 sm:px-8 dark:bg-[#101010] dark:border-gray-800">
      <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-white">
        Seller Dashboard
      </h1>

      <div className="flex items-center gap-4 relative">
        {/* 🔔 Notification Icon */}
        <img
          src="/images/notification-bell.png"
          alt="Notifications"
          className="size-7 cursor-pointer hover:opacity-80 transition"
          onClick={() => {
            setActiveSection("notifications");
            setCurrentView("notifications");
          }}
        />

        {/* 👤 Profile Dropdown */}
        <div className="relative">
          <img
            src="/images/profile-avatar-header.png"
            alt="Profile"
            className="size-8 rounded-full cursor-pointer hover:ring-2 hover:ring-[#D19537] transition"
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
          />

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-200 bg-white shadow-lg dark:bg-[#1b1b1b] dark:border-gray-700 z-50">
              <button
                onClick={() => {
                  setActiveSection("manageMyShop");
                  setCurrentView("manageMyShop");
                  setShowProfileDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-[#2a2a2a] dark:text-white"
              >
                Manage My Shop
              </button>

              <button
                onClick={() => {
                  setActiveSection("customerChats");
                  setCurrentView("customerChats");
                  setShowProfileDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-[#2a2a2a] dark:text-white"
              >
                Customer Chats
              </button>

              <button
                onClick={() => {
                  setShowLogoutModal(true);
                  setShowProfileDropdown(false);
                }}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-[#2a2a2a]"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* ☰ Mobile Menu */}
        <button
          className="text-gray-600 dark:text-white lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          ☰
        </button>
      </div>
    </header>
  );
};
