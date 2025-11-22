"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function RewardsPointsPage() {
  // ✅ All reward points data
  const pointsData = [
    {
      date: "07/15/2024",
      action: "Purchase",
      points: "+250",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "07/10/2024",
      action: "Review",
      points: "+50",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "07/05/2024",
      action: "Referral",
      points: "+500",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "06/20/2024",
      action: "Redemption",
      points: "-350",
      status: "Redeemed",
      statusColor: "bg-[#E87A3F]",
    },
    {
      date: "06/15/2024",
      action: "Purchase",
      points: "+700",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "06/10/2024",
      action: "Referral",
      points: "+250",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "06/08/2024",
      action: "Purchase",
      points: "+120",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "06/05/2024",
      action: "Review",
      points: "+60",
      status: "Completed",
      statusColor: "bg-green-500",
    },
    {
      date: "06/01/2024",
      action: "Redemption",
      points: "-200",
      status: "Redeemed",
      statusColor: "bg-[#E87A3F]",
    },
    {
      date: "05/20/2024",
      action: "Purchase",
      points: "+400",
      status: "Completed",
      statusColor: "bg-green-500",
    },
  ];

  // ✅ Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // ✅ Derived pagination data
  const totalPages = Math.ceil(pointsData.length / itemsPerPage);
  const paginatedData = pointsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-4 sm:ml-20">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Reward Points
          </h1>
          <p className="text-gray-600">
            Earn points with every purchase and unlock exclusive rewards.
          </p>
        </div>

        {/* Points Display Container */}
        <div className="mb-8 w-full rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6 md:p-8 lg:w-[1248px]">
          <div className="mb-4 flex flex-row gap-4 items-center justify-between sm:mb-6 sm:gap-6">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <Image
                src="/images/coin-icon.png"
                alt="Coin icon"
                width={48}
                height={48}
                className="size-8 sm:size-12"
              />
              <h2 className="text-[14px] font-bold text-gray-900 sm:text-2xl">
                1265 Points
              </h2>
            </div>
            <Link href="/howtousepoints">
              <Button className="h-11 w-36 rounded-[20px] bg-yellow-400 font-semibold text-black hover:bg-yellow-500 sm:h-12 sm:w-[150px]">
                Earn Points
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 sm:gap-8">
            <div>
              <h3 className="mb-2 text-base font-semibold text-gray-900 sm:text-lg">
                For Customer
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">•</span>
                <span className="text-[11px] text-gray-700">
                  100 Points = $1
                </span>
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-base font-semibold text-gray-900 sm:text-lg">
                For Seller
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">•</span>
                <span className="text-[11px] text-gray-700">
                  1000 Points = One Month (Free) Premium Plan
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 sm:mt-[22px]">
            <a
              href="/howtousepoints"
              className="text-sm text-blue-600 underline hover:text-blue-800"
            >
              How it Works
            </a>
          </div>
        </div>

        {/* Points Activity Section */}
        <div className="w-full rounded-lg bg-white shadow-sm lg:w-[1248px]">
          <div className="p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-gray-900 sm:text-xl">
              Points Activity
            </h2>
          </div>

          <div className="w-full">
            <table className="w-full table-fixed">
              <colgroup>
                <col className="w-[28%] sm:w-[25%] lg:w-[25%]" />
                <col className="w-[28%] sm:w-[25%] lg:w-[25%]" />
                <col className="w-[24%] sm:w-[25%] lg:w-[25%]" />
                <col className="w-1/5 sm:w-[25%] lg:w-[25%]" />
              </colgroup>

              <thead className="bg-gray-50">
                <tr>
                  <th className="p-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6 sm:py-4 sm:text-sm">
                    Date
                  </th>
                  <th className="p-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6 sm:py-4 sm:text-sm">
                    Action
                  </th>
                  <th className="p-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6 sm:py-4 sm:text-sm">
                    Points
                  </th>
                  <th className="p-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 sm:px-6 sm:py-4 sm:text-sm">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 bg-white">
                {paginatedData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="truncate p-2 text-xs text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                      {item.date}
                    </td>
                    <td className="truncate p-2 text-xs text-gray-900 sm:px-6 sm:py-4 sm:text-sm">
                      {item.action}
                    </td>
                    <td className="p-2 text-xs sm:px-6 sm:py-4 sm:text-sm">
                      <div className="flex min-w-0 items-center gap-1 sm:gap-2">
                        <Image
                          src="/images/table-coin-icon.png"
                          alt="Coin icon"
                          width={16}
                          height={16}
                          className="size-3.5 shrink-0 sm:size-4"
                        />
                        <span
                          className={`truncate font-medium ${
                            item.points.startsWith("+")
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {item.points}
                        </span>
                      </div>
                    </td>
                    <td className="p-2 sm:px-6 sm:py-4">
                      <span
                        className={`inline-flex items-center justify-center text-[8px] font-medium text-white 
                          w-[50px] sm:w-[104px] md:w-[120px] lg:w-[140px] 
                          sm:text-[9px] md:text-[10px] lg:text-[11px] 
                          ${item.statusColor}`}
                        style={{
                          height: "24px",
                          borderRadius: "12px",
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ Pagination Functional */}
          <div className="border-t border-gray-200 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:gap-0">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="order-2 flex items-center space-x-2 bg-transparent text-gray-600 sm:order-1 disabled:opacity-50"
              >
                <ChevronLeft className="size-4" />
                <span>Previous</span>
              </Button>

              <div className="order-1 flex items-center space-x-2 sm:order-2">
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`size-8 rounded text-sm ${
                      currentPage === i + 1
                        ? "bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                        : "bg-transparent text-gray-700 hover:text-[#E87A3F]"
                    }`}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>

              <Button
                variant="outline"
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="order-3 flex items-center space-x-2 bg-transparent text-gray-600 disabled:opacity-50"
              >
                <span>Next</span>
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
