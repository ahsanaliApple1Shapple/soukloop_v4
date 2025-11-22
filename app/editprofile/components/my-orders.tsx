"use client";

import { useState } from "react";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("All Order");

  const allOrders = [
    {
      id: "#3456_768",
      date: "October 17, 2023",
      status: "Delivered",
      price: "$1234.00",
    },
    {
      id: "#3456_980",
      date: "October 11, 2023",
      status: "Delivered",
      price: "$345.00",
    },
    {
      id: "#3456_030",
      date: "August 12, 2023",
      status: "Delivered",
      price: "$845.00",
    },
    {
      id: "#3456_030",
      date: "August 12, 2023",
      status: "Delivered",
      price: "$845.00",
    },
  ];

  const getFilteredOrders = () => {
    switch (activeTab) {
      case "To ship":
        return allOrders.filter((order) => order.status === "Pending");
      case "Delivered":
        return allOrders.filter((order) => order.status === "Delivered");
      case "Reviews":
        return allOrders.filter((order) => order.status === "Delivered");
      default:
        return allOrders;
    }
  };

  const filteredOrders = getFilteredOrders();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="mx-auto px-3 py-4 pb-16 max-[400px]:px-2 max-[400px]:py-3 sm:p-6 sm:pb-20 md:py-8 md:pb-[250px] lg:px-8">
        {/* Orders Section */}
        <div className="rounded-lg bg-white shadow-sm">
          {/* Order Tabs */}
          <div className="hide-scrollbar overflow-x-auto border-b border-gray-200">
            <nav className="flex min-w-max space-x-0 px-3 max-[400px]:px-2 sm:px-4 md:space-x-8 md:px-6">
              {["All Order", "To ship", "Delivered", "Reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 p-3 text-xs font-medium max-[400px]:px-2 max-[400px]:py-2.5 max-[400px]:text-[11px] sm:p-4 sm:text-sm
                              md:px-1
                    ${
                      activeTab === tab
                        ? "border-[#E87A3F] text-[#E87A3F]"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            {/* Desktop Table */}
            <table className="hidden w-full md:table">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Number ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Dates
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    {activeTab === "Reviews" ? "Reviews" : "Price"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredOrders.map((order, index) => (
                  <tr key={index}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                      {order.date}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                        {order.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      {activeTab === "Reviews" ? (
                        <button className="flex items-center font-medium text-[#E87A3F] hover:text-[#d6692f]">
                          View review
                          <svg
                            className="ml-1 size-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      ) : (
                        <span className="font-medium text-gray-900">
                          {order.price}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Tablet (>=640 & <768) */}
            <table className="hidden w-full sm:table md:hidden">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Number ID
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                    {activeTab === "Reviews" ? "Reviews" : "Price"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredOrders.map((order, index) => (
                  <tr key={index}>
                    <td className="whitespace-nowrap p-4">
                      <div className="text-sm font-medium text-gray-900">
                        {order.id}
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {order.date}
                      </div>
                    </td>
                    <td className="whitespace-nowrap p-4">
                      <span className="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                        {order.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap p-4 text-sm">
                      {activeTab === "Reviews" ? (
                        <button className="flex items-center font-medium text-[#E87A3F] hover:text-[#d6692f]">
                          View
                          <svg
                            className="ml-1 size-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      ) : (
                        <span className="font-medium text-gray-900">
                          {order.price}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile Cards (<640px) */}
            <div className="sm:hidden">
              {filteredOrders.map((order, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 p-4 max-[400px]:p-3"
                >
                  <div className="mb-3 flex items-start justify-between max-[400px]:mb-2">
                    <div className="break-words text-base font-semibold text-gray-900 max-[400px]:text-sm">
                      {order.id}
                    </div>
                    <span
                      className={`inline-flex shrink-0 rounded-full px-2 py-1 text-xs font-medium
                                  max-[400px]:px-1.5 max-[400px]:text-[10px]
                        ${
                          order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="mb-3 flex items-center justify-between max-[400px]:mb-2">
                    <div className="text-sm text-gray-600 max-[400px]:text-xs">
                      Date:
                    </div>
                    <div className="text-sm text-gray-900 max-[400px]:text-xs">
                      {order.date}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600 max-[400px]:text-xs">
                      Price:
                    </div>
                    <div className="text-base font-semibold text-gray-900 max-[400px]:text-sm">
                      {order.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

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
