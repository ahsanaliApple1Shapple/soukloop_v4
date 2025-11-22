"use client";
import { Button } from "@/components/ui/button";
import { Star, X, Search } from "lucide-react";
import { useState } from "react";
export default function SellerProfile() {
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
    <>
      <section className="bg-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Banner Image */}
          {/* <div className="w-full h-[400px] md:h-[400px] bg-gray-100">
        <img src="/hero-banner.png" alt="Banner" className="w-full h-full object-cover" />
      </div> */}
          {/* On mobile: stack vertically, on larger keep row */}
          <div className="flex flex-col items-start space-y-6 sm:flex-row sm:space-x-6 sm:space-y-0">
            {/* Profile Image */}
            <div className="relative z-10 -mt-16 mb-6 size-32 overflow-hidden rounded-full border-4 border-white shadow-lg">
              <img
                src="/images/new-profile-image.png"
                alt="User Profile"
                className="size-full object-cover object-center"
              />
            </div>

            {/* Profile Info */}
            <div className="mb-6">
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Seller_Name_here
              </h2>

              <div className="mb-2 flex flex-col space-y-1 text-sm text-gray-600 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
                <span>05 sold</span>
                <span className="hidden sm:inline">•</span>
                <span>Active today</span>
              </div>

              <div className="mb-2 flex space-x-1 sm:justify-start">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">(62)</span>
              </div>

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

              <div className="mb-4">
                <h3 className="mb-1 font-semibold text-gray-900">
                  Seller_Name_Shop
                </h3>
                <p className="text-sm text-gray-600">
                  feel free to dm w any questions! & all prices negotiable
                </p>
              </div>

              {/* Buttons stack on mobile */}
              <div className="flex flex-row gap-3 sm:flex-row sm:space-x-3">
                <Button className="h-12 w-full rounded-lg bg-[#e0622c] text-white hover:bg-[#d96d34] sm:h-14 sm:w-[297px]">
                  Follow
                </Button>
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-lg border-[#e0622c] bg-[#FEF3EC] text-[#e0622c] hover:bg-[#FEF3EC] sm:h-14 sm:w-[297px]"
                >
                  Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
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
    </>
  );
}
