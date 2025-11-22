"use client";
import { Star, ChevronDown, X, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
export default function UserProfileSection() {
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [showFollowingModal, setShowFollowingModal] = useState(false);
  const followers = [
    {
      id: 1,
      name: "Florencio Dorrance",
      title: "Market Development Manager",
      avatar: "/professional-man.png",
      hasViewProfile: true,
    },
    {
      id: 2,
      name: "Florencio Dorrance",
      title: "Administrator",
      avatar: "/casual-man.png",
      hasViewProfile: false,
    },
    {
      id: 3,
      name: "Florencio Dorrance",
      title: "Area Sales Manager",
      avatar: "/confident-business-woman.png",
      hasViewProfile: true,
    },
    {
      id: 4,
      name: "Florencio Dorrance",
      title: "Proposal Writer",
      avatar: "/creative-person.png",
      hasViewProfile: false,
    },
  ];

  const following = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: "Florencio Dorrance",
    title:
      i % 3 === 0
        ? "Market Development Manager"
        : i % 3 === 1
        ? "Administrator"
        : i % 2 === 0
        ? "Area Sales Manager"
        : "Proposal Writer",
    avatar: `/placeholder.svg?height=48&width=48&query=person ${i + 1}`,
  }));
  return (
    <div className="bg-white">
      {/* Banner Image */}
      <div className="h-[300px] w-full bg-gray-100">
        <img src="/hero-banner.png" alt="Banner" className="size-full" />
      </div>

      {/* Profile Section */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Info Section */}
        <div className="mb-8 flex flex-col items-start">
          {/* Profile Image */}
          <div className="relative z-10 -mt-16 mb-6 size-32 overflow-hidden rounded-full border-4 border-white shadow-lg">
            <img
              src="/images/new-profile-image.png"
              alt="User Profile"
              className="size-full object-cover object-center"
            />
          </div>

          {/* User Info */}
          <div className="mb-6">
            <h1 className="mb-2 text-2xl font-bold text-gray-900">
              User_Name_here
            </h1>
            <p className="mb-2 text-gray-600">05 Sold - Active Now</p>

            {/* Rating */}
            <div className="mb-4 flex items-center">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="size-4 fill-orange-400 text-orange-400"
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">(167)</span>
            </div>

            {/* Followers */}
            <div className="mb-4 flex items-center space-x-6 text-sm text-gray-600">
              <button
                onClick={() => setShowFollowersModal(true)}
                className="transition-colors hover:text-[#e0622c]"
              >
                <strong className="text-gray-900">4</strong> Followers
              </button>
              <button
                onClick={() => setShowFollowingModal(true)}
                className="transition-colors hover:text-[#e0622c]"
              >
                <strong className="text-gray-900">12</strong> Following
              </button>
            </div>

            {/* Shop Name */}
            <div className="mb-2">
              <h2 className="mb-1 font-semibold text-gray-900">Shop_Name</h2>
              <p className="text-sm text-gray-600">
                feel free to dm w any questions! & all prices negotiable
              </p>
            </div>
          </div>

          {/* Products Section */}
          <div className="w-full">
            {/* Product Tabs */}
            <div className="mb-6 border-b border-gray-200">
              <div className="flex space-x-8">
                <button className="border-b-2 border-orange-500 pb-3 font-extrabold text-orange-500">
                  All Products
                </button>
                <button className="pb-3 font-extrabold text-gray-600 hover:text-gray-900">
                  Sold
                </button>
              </div>
            </div>

            {/* Filter Dropdowns */}
            <div className="mb-8 grid w-full grid-cols-2 gap-3 md:flex md:h-[44px] md:w-[1248px] md:gap-4">
              <div className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[50px] border border-gray-200 bg-gray-50 px-6 hover:bg-gray-100 md:h-[44px] md:w-[240px]">
                <span className="text-gray-700">Category</span>
                <ChevronDown className="size-4 text-gray-500" />
              </div>
              <div className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[50px] border border-gray-200 bg-gray-50 px-6 hover:bg-gray-100 md:h-[44px] md:w-[240px]">
                <span className="text-gray-700">Price</span>
                <ChevronDown className="size-4 text-gray-500" />
              </div>
              <div className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[50px] border border-gray-200 bg-gray-50 px-6 hover:bg-gray-100 md:h-[44px] md:w-[240px]">
                <span className="text-gray-700">Size</span>
                <ChevronDown className="size-4 text-gray-500" />
              </div>
              <div className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[50px] border border-gray-200 bg-gray-50 px-6 hover:bg-gray-100 md:h-[44px] md:w-[240px]">
                <span className="text-gray-700">Brand</span>
                <ChevronDown className="size-4 text-gray-500" />
              </div>
              <div className="flex h-10 w-full cursor-pointer items-center justify-between rounded-[50px] border border-gray-200 bg-gray-50 px-6 hover:bg-gray-100 md:h-[44px] md:w-[240px]">
                <span className="text-gray-700">Condition</span>
                <ChevronDown className="size-4 text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Start Selling Section */}
      <div className="bg-white py-2">
        <div className="mx-auto flex max-w-4xl justify-center px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[438px] w-full max-w-[500px] flex-col items-center justify-center rounded-2xl border bg-white p-6 text-center shadow-sm sm:p-8">
            {/* Sell Icon */}
            <div className="mb-6 size-16">
              <img
                src="/images/sell-icon.png"
                alt="Sell Icon"
                className="size-full"
              />
            </div>

            {/* Title */}
            <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">
              Start Selling with
              <br />
              Soukloop
            </h2>

            {/* Description */}
            <p className="mb-8 max-w-sm text-sm text-gray-600 sm:text-base">
              Clear out your closet and turn your unused clothes into extra
              cash. With Soukloop, selling is simple, sustainable, and actually
              fun.
            </p>

            {/* Sell Now Button */}
            <button className="h-12 w-full rounded-full bg-orange-500 font-medium text-white transition-colors hover:bg-orange-600 sm:h-[56px] sm:w-[436px]">
              Sell Now
            </button>
          </div>
        </div>
      </div>
      {showFollowersModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div
            className="relative flex max-h-[90vh] w-full max-w-[481px] flex-col rounded-2xl bg-white p-6"
            style={{ borderRadius: "16px" }}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Followers</h2>
              <button
                onClick={() => setShowFollowersModal(false)}
                className="flex size-10 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full max-w-[417px] rounded-lg border border-gray-200 py-3 pl-12 pr-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#e0622c]"
                style={{ height: "52px", borderRadius: "8px" }}
              />
            </div>

            <div
              className="space-y-4 overflow-y-auto"
              style={{ maxHeight: "280px" }}
            >
              {followers.map((follower) => (
                <div
                  key={follower.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={follower.avatar || "/placeholder.svg"}
                      alt={follower.name}
                      className="size-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {follower.name}
                      </h3>
                      <p className="text-sm text-gray-500">{follower.title}</p>
                    </div>
                  </div>
                  <Button
                    className={
                      follower.hasViewProfile
                        ? "bg-[#e0622c] text-white hover:bg-[#d96d34]"
                        : "border-0 bg-[#FEF3EC] text-[#e0622c] hover:bg-[#FDE8D7]"
                    }
                    style={{
                      width: "120px",
                      height: "42px",
                      borderRadius: "8px",
                    }}
                  >
                    {follower.hasViewProfile ? "View profile" : "Message"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showFollowingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div
            className="relative flex max-h-[90vh] w-full max-w-[481px] flex-col rounded-2xl bg-white p-6"
            style={{ borderRadius: "16px" }}
          >
            <div className="mb-6 flex shrink-0 items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Following</h2>
              <button
                onClick={() => setShowFollowingModal(false)}
                className="flex size-10 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative mb-6 shrink-0">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full max-w-[417px] rounded-lg border border-gray-200 py-3 pl-12 pr-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#e0622c]"
                style={{ height: "52px", borderRadius: "8px" }}
              />
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="space-y-4 pr-2">
                {following.map((person) => (
                  <div
                    key={person.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={person.avatar || "/placeholder.svg"}
                        alt={person.name}
                        className="size-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {person.name}
                        </h3>
                        <p className="text-sm text-gray-500">{person.title}</p>
                      </div>
                    </div>
                    <Button
                      className="shrink-0 border-0 bg-[#FEF3EC] text-[#e0622c] hover:bg-[#FDE8D7]"
                      style={{
                        width: "120px",
                        height: "42px",
                        borderRadius: "8px",
                      }}
                    >
                      Message
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
