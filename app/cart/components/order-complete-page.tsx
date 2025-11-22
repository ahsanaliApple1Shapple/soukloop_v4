// "use client";

// import { Button } from "@/components/ui/button";
// import { useOrders } from "@/src/hooks/useOrders";
// import { Loader2 } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// interface OrderCompletePageProps {
//   orderId?: string;
// }

// export default function OrderCompletePage({ orderId }: OrderCompletePageProps) {
//   const { data: orders, isLoading } = useOrders();

//   // Find the order by ID if provided
//   const order =
//     orderId && orders ? orders.find((o) => o.id === orderId) : orders?.[0];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Order Complete Header */}
//       <div className="bg-white py-8">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="mb-8 text-center text-4xl font-bold">Complete!</h1>
//         </div>
//       </div>

//       {/* Order Complete Content */}
//       <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-2xl">
//           {/* Card */}
//           <div className="rounded-xl bg-white p-8 text-center shadow-lg">
//             {/* Thank You Message */}
//             <div className="mb-12">
//               <p className="mb-4 text-xl text-gray-600">Thank you! 🎉</p>
//               <h2 className="mb-8 text-3xl font-bold">
//                 Your order has been
//                 <br />
//                 received
//               </h2>

//               {/* Loading State */}
//               {isLoading && (
//                 <div className="flex h-32 items-center justify-center">
//                   <Loader2 className="size-10 animate-spin text-[#E87A3F]" />
//                 </div>
//               )}

//               {/* Order Items */}
//               {!isLoading && order && (
//                 <>
//                   <div className="mb-16 flex flex-wrap justify-center gap-4">
//                     {order.items.map((item) => (
//                       <div key={item.id} className="relative">
//                         <div className="relative size-20 rounded-lg bg-gray-100">
//                           <Image
//                             src="/premium-brown-leather-bag.png"
//                             alt={item.title}
//                             fill
//                             className="rounded-lg object-cover"
//                           />
//                         </div>
//                         <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-black text-xs text-white">
//                           {item.quantity}
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Order Details */}
//                   <div className="mx-auto max-w-md rounded-lg bg-gray-50 p-6 text-left shadow-sm">
//                     <div className="space-y-4">
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Order code:</span>
//                         <div className="flex items-center">
//                           <span className="font-medium">
//                             #{order.id.slice(0, 8)}
//                           </span>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             className="ml-2 h-auto p-0"
//                             onClick={() =>
//                               navigator.clipboard.writeText(order.id)
//                             }
//                           >
//                             📋
//                           </Button>
//                         </div>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Date:</span>
//                         <span className="font-medium">
//                           {new Date(order.createdAt).toLocaleDateString(
//                             "en-US",
//                             {
//                               year: "numeric",
//                               month: "long",
//                               day: "numeric",
//                             }
//                           )}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Total:</span>
//                         <span className="font-medium">
//                           ${(order.totalCents / 100).toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Status:</span>
//                         <span className="font-medium capitalize">
//                           {order.status.toLowerCase()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-gray-600">Items:</span>
//                         <span className="font-medium">
//                           {order.items.length}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}

//               {/* No Order Found */}
//               {!isLoading && !order && (
//                 <div className="mb-16">
//                   <p className="text-gray-600">Order details not available</p>
//                 </div>
//               )}

//               {/* Purchase History + Shop More Buttons */}
//               <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
//                 <Link href="/trackorders" className="w-full sm:w-[340px]">
//                   <Button className="w-full rounded-[80px] bg-[#E87A3F] px-2 text-lg font-medium text-white hover:bg-[#d96d34]">
//                     Track Order
//                   </Button>
//                 </Link>

//                 <Link href="/products" className="w-full sm:w-[340px]">
//                   <Button className="w-full rounded-[80px] bg-[#E87A3F] px-2 text-lg font-medium text-white hover:bg-[#d96d34]">
//                     Shop More
//                   </Button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useOrders } from "@/src/hooks/useOrders";
import { Loader2 } from "lucide-react";
import Image from "next/image";

interface OrderCompletePageProps {
  orderId?: string;
}

export default function OrderCompletePage({ orderId }: OrderCompletePageProps) {
  const { clearCart } = useCart();
  const { data: orders, isLoading } = useOrders();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  // Find order by ID if provided, else use first
  const order =
    orderId && orders ? orders.find((o) => o.id === orderId) : orders?.[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Order Complete Header */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-8 text-center text-4xl font-bold">Complete!</h1>
          {/* <ProgressSteps currentStep={3} /> */}
        </div>
      </div>

      {/* Order Complete Content */}
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Card */}
          <div className="rounded-xl bg-white p-8 text-center shadow-lg">
            <div className="mb-12">
              <p className="mb-4 text-xl text-gray-600">Thank you! 🎉</p>
              <h2 className="mb-8 text-3xl font-bold">
                Your order has been
                <br />
                received
              </h2>

              {/* Loading State */}
              {isLoading && (
                <div className="flex h-32 items-center justify-center">
                  <Loader2 className="size-10 animate-spin text-[#E87A3F]" />
                </div>
              )}

              {/* Order Items (Dynamic or Static fallback) */}
              {!isLoading && order && (
                <>
                  <div className="mb-16 flex flex-wrap justify-center gap-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="relative">
                        <div className="relative size-20 rounded-lg bg-gray-100">
                          <Image
                            src={item.image || "/premium-brown-leather-bag.png"}
                            alt={item.title}
                            fill
                            className="rounded-lg object-cover"
                          />
                        </div>
                        <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-black text-xs text-white">
                          {item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Details */}
                  <div className="mx-auto max-w-md rounded-lg bg-gray-50 p-6 text-left shadow-sm">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order code:</span>
                        <div className="flex items-center">
                          <span className="font-medium">
                            #{order.id.slice(0, 8)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-2 h-auto p-0"
                            onClick={() =>
                              navigator.clipboard.writeText(order.id)
                            }
                          >
                            📋
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">
                          <time datetime={order.createdAt} suppressHydrationWarning>
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )}
                          </time>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">
                          ${(order.totalCents / 100).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className="font-medium capitalize">
                          {order.status.toLowerCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Items:</span>
                        <span className="font-medium">
                          {order.items.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Static Fallback (when no dynamic order available) */}
              {!isLoading && !order && (
                <>
                  <div className="mb-16 flex flex-wrap justify-center gap-4">
                    <div className="relative">
                      <img
                        src="/premium-brown-leather-bag.png"
                        alt="Premium Leather Bag"
                        className="size-20 rounded-lg object-cover"
                      />
                      <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-black text-xs text-white">
                        2
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src="/premium-gray-leather-bag.png"
                        alt="Premium Leather Bag"
                        className="size-20 rounded-lg object-cover"
                      />
                      <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-black text-xs text-white">
                        2
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src="/premium-pink-leather-bag.png"
                        alt="Premium Leather Bag"
                        className="size-20 rounded-lg object-cover"
                      />
                      <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-black text-xs text-white">
                        1
                      </div>
                    </div>
                  </div>

                  <div className="mx-auto max-w-md rounded-lg bg-gray-50 p-6 text-left shadow-sm">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order code:</span>
                        <div className="flex items-center">
                          <span className="font-medium">#0123_45678</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-2 h-auto p-0"
                          >
                            📋
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">October 19, 2023</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">$1,345.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment method:</span>
                        <span className="font-medium">Credit Card</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Purchase History + Shop More Buttons */}
              <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <Link
                  href={
                    order ? "/trackorders" : "/editprofile?section=my-orders"
                  }
                  className="w-full sm:w-[340px]"
                >
                  <Button className="w-full h-12 rounded-[80px] bg-[#E87A3F] px-2 text-lg font-medium text-white hover:bg-[#d96d34]">
                    {order ? "Track Order" : "Purchase history"}
                  </Button>
                </Link>

                <Link href="/products" className="w-full sm:w-[340px]">
                  <Button className="w-full h-12 rounded-[80px] bg-[#E87A3F] px-2 text-lg font-medium text-white hover:bg-[#d96d34]">
                    Shop More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
