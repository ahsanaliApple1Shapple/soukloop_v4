import EcommerceHeader from "@/components/ecommerce-header";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

interface Notification {
  id: number;
  avatar: string;
  name: string;
  action: string;
  time: string;
  actionButton?: {
    text: string;
    variant: "cart" | "profile";
    link?: string; // ✅ add this for navigation
  };
  productImage?: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    avatar: "/avatars/avatar1.png",
    name: "Stephen Leach",
    action: "liked your post",
    time: "10:02 AM",
    productImage: "/icons/handbag.png",
  },
  {
    id: 2,
    avatar: "/avatars/avatar2.png",
    name: "Carl Ham",
    action:
      "Your saved item is on sale! View your cart now to grab the discount.",
    time: "10:01 AM",
    actionButton: {
      text: "View cart",
      variant: "cart",
      link: "/cart",
    },
  },
  {
    id: 3,
    avatar: "/avatars/avatar3.png",
    name: "Hannah Peres",
    action: "started following you.",
    time: "10:01 AM",
    actionButton: {
      text: "View profile",
      variant: "profile",
      link: "/userprofile", // 👈 add link here
    },
  },
  {
    id: 4,
    avatar: "/avatars/avatar4.png",
    name: "Hannah Peres",
    action: "review on your post. Good luck!",
    time: "9:59 AM",
    productImage: "/icons/handbag.png",
  },
  {
    id: 5,
    avatar: "/avatars/avatar1.png",
    name: "Tia Marshall",
    action: "started following you.",
    time: "8:02 PM",
    actionButton: {
      text: "View profile",
      variant: "profile",
      link: "/userprofile",
    },
  },
  {
    id: 6,
    avatar: "/avatars/avatar1.png",
    name: "Tia Marshall",
    action: "liked your post.",
    time: "10:02 AM",
    productImage: "/icons/handbag.png",
  },
  {
    id: 7,
    avatar: "/avatars/avatar2.png",
    name: "Carl Ham",
    action:
      "Your saved item is on sale! View your cart now to grab the discount.",
    time: "10:01 AM",
    actionButton: {
      text: "View cart",
      variant: "cart",
      link: "/cart",
    },
  },
  {
    id: 8,
    avatar: "/avatars/avatar4.png",
    name: "Hannah Peres",
    action: "review on your post. Good luck!",
    time: "9:59 AM",
    productImage: "/icons/handbag.png",
  },
  {
    id: 9,
    avatar: "/avatars/avatar1.png",
    name: "Stephen Leach",
    action: "liked your post.",
    time: "10:02 AM",
    productImage: "/icons/handbag.png",
  },
];

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <EcommerceHeader />

      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full">
          {/* Page Title */}
          <h1 className="mb-6 text-2xl font-semibold text-gray-900">
            Notification [{notifications.length}]
          </h1>

          {/* Notifications List */}
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex w-full items-start gap-4 rounded-lg border border-gray-100 bg-white p-4 transition-colors hover:bg-gray-50"
              >
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="size-12 overflow-hidden rounded-full">
                    <Image
                      src={notification.avatar || "/placeholder.svg"}
                      alt={notification.name}
                      width={48}
                      height={48}
                      className="size-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        <span className="font-semibold">
                          {notification.name}
                        </span>{" "}
                        <span className="text-gray-600">
                          {notification.action}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {notification.time}
                      </p>
                    </div>

                    {/* Action Button or Product Image */}
                    <div className="ml-4 shrink-0">
                      {notification.actionButton ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className={`h-8 rounded-md px-3 py-1 text-xs ${
                            notification.actionButton.variant === "cart"
                              ? "border-[#E87A3F] bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                              : "border-[#E87A3F] bg-[#E87A3F] text-white hover:bg-[#d96d34]"
                          }`}
                        >
                          {notification.actionButton.text}
                        </Button>
                      ) : notification.productImage ? (
                        <div className="flex size-12 items-center justify-center">
                          <Image
                            src={
                              notification.productImage || "/placeholder.svg"
                            }
                            alt="Product"
                            width={48}
                            height={48}
                            className="size-12 object-contain"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
