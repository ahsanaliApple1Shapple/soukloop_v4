"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useOrders } from "@/src/hooks/useOrders"
import { CheckCircle, Loader2, AlertCircle, Copy, Check } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "../components/header"
import FooterSection from "../components/footer-section"

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams?.get("orderId")
  const paymentFailed = searchParams?.get("paymentFailed") === "true"
  
  const { data: orders, isLoading } = useOrders()
  const [copied, setCopied] = useState(false)
  
  // Find the order
  const order = orderId && orders ? orders.find(o => o.id === orderId) : null

  const handleCopyOrderId = () => {
    if (orderId) {
      navigator.clipboard.writeText(orderId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Card */}
          <div className="rounded-xl bg-white p-8 text-center shadow-lg">
            {/* Loading State */}
            {isLoading && (
              <div className="flex h-64 flex-col items-center justify-center gap-4">
                <Loader2 className="size-12 animate-spin text-[#E87A3F]" />
                <p className="text-gray-600">Loading order details...</p>
              </div>
            )}

            {/* Payment Failed Warning */}
            {paymentFailed && !isLoading && (
              <div className="mb-6 flex items-center gap-3 rounded-lg bg-yellow-50 p-4 text-yellow-800">
                <AlertCircle className="size-5 shrink-0" />
                <p className="text-left text-sm">
                  Your order was created, but payment processing failed. Please try completing payment from your orders page.
                </p>
              </div>
            )}

            {/* Success Content */}
            {!isLoading && (
              <>
                {/* Success Icon */}
                <div className="mb-6 flex justify-center">
                  <div className="flex size-20 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="size-12 text-green-600" />
                  </div>
                </div>

                {/* Thank You Message */}
                <div className="mb-8">
                  <p className="mb-2 text-xl text-gray-600">Thank you! 🎉</p>
                  <h2 className="mb-4 text-3xl font-bold">
                    {paymentFailed ? "Order Created" : "Payment Successful"}
                  </h2>
                  <p className="text-gray-600">
                    {paymentFailed 
                      ? "Your order has been placed. Please complete payment to proceed."
                      : "Your order has been received and payment confirmed."}
                  </p>
                </div>

                {/* Order Items */}
                {order && order.items && order.items.length > 0 && (
                  <div className="mb-8 flex flex-wrap justify-center gap-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="relative">
                        <div className="relative size-20 rounded-lg bg-gray-100">
                          <Image
                            src="/premium-brown-leather-bag.png"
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
                )}

                {/* Order Details */}
                {order ? (
                  <div className="mx-auto mb-8 max-w-md rounded-lg bg-gray-50 p-6 text-left shadow-sm">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Order ID:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">#{order.id.slice(0, 12)}...</span>
                          <button
                            onClick={handleCopyOrderId}
                            className="rounded p-1 hover:bg-gray-200"
                            title="Copy full order ID"
                          >
                            {copied ? (
                              <Check className="size-4 text-green-600" />
                            ) : (
                              <Copy className="size-4 text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">
                          <time datetime={order.createdAt} suppressHydrationWarning>
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </time>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">${(order.totalCents / 100).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`font-medium capitalize ${
                          order.status === 'PAID' ? 'text-green-600' : 
                          order.status === 'PENDING' ? 'text-yellow-600' : 
                          'text-gray-600'
                        }`}>
                          {order.status.toLowerCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Items:</span>
                        <span className="font-medium">{order.items.length}</span>
                      </div>
                    </div>
                  </div>
                ) : orderId ? (
                  <div className="mx-auto mb-8 max-w-md rounded-lg bg-gray-50 p-6 text-left shadow-sm">
                    <p className="text-center text-gray-600">
                      Order #{orderId.slice(0, 8)}... created successfully
                    </p>
                  </div>
                ) : (
                  <div className="mb-8">
                    <p className="text-gray-600">Order details not available</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                  <Link href="/trackorders" className="w-full sm:w-[300px]">
                    <Button className="w-full rounded-[80px] bg-[#E87A3F] px-6 py-6 text-lg font-medium text-white hover:bg-[#d96d34]">
                      Track Order
                    </Button>
                  </Link>

                  <Link href="/products" className="w-full sm:w-[300px]">
                    <Button className="w-full rounded-[80px] border-2 border-[#E87A3F] bg-white px-6 py-6 text-lg font-medium text-[#E87A3F] hover:bg-[#FEF3EC]">
                      Continue Shopping
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  )
}
