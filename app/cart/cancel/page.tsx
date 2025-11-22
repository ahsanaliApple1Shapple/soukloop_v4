"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { XCircle, ArrowLeft, ShoppingCart } from "lucide-react"
import Link from "next/link"
import Header from "../components/header"
import FooterSection from "../components/footer-section"

export default function PaymentCancelPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams?.get("orderId")
  const reason = searchParams?.get("reason") || "Payment was cancelled"

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Card */}
          <div className="rounded-xl bg-white p-8 text-center shadow-lg">
            {/* Cancel Icon */}
            <div className="mb-6 flex justify-center">
              <div className="flex size-20 items-center justify-center rounded-full bg-red-100">
                <XCircle className="size-12 text-red-600" />
              </div>
            </div>

            {/* Cancel Message */}
            <div className="mb-8">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                Payment Cancelled
              </h2>
              <p className="mb-2 text-lg text-gray-600">
                {reason}
              </p>
              <p className="text-gray-500">
                Don't worry, no charges were made to your account.
              </p>
            </div>

            {/* Order Info */}
            {orderId && (
              <div className="mx-auto mb-8 max-w-md rounded-lg bg-gray-50 p-6">
                <p className="text-sm text-gray-600">
                  Order ID: <span className="font-medium text-gray-900">#{orderId.slice(0, 12)}...</span>
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  Your order has been created but payment was not completed.
                  You can retry payment from your orders page.
                </p>
              </div>
            )}

            {/* What Happened Section */}
            <div className="mx-auto mb-8 max-w-md rounded-lg border border-gray-200 p-6 text-left">
              <h3 className="mb-4 font-semibold text-gray-900">What happened?</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#E87A3F]">•</span>
                  <span>You cancelled the payment on the payment gateway</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#E87A3F]">•</span>
                  <span>The payment session may have expired</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#E87A3F]">•</span>
                  <span>There may have been a technical issue</span>
                </li>
              </ul>
            </div>

            {/* Next Steps */}
            <div className="mx-auto mb-8 max-w-md rounded-lg bg-blue-50 p-6 text-left">
              <h3 className="mb-4 font-semibold text-gray-900">What's next?</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-blue-600">1.</span>
                  <span>Review your cart and try checking out again</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-blue-600">2.</span>
                  <span>Try a different payment method</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-blue-600">3.</span>
                  <span>Contact support if you continue to experience issues</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              {orderId ? (
                <Link href={`/trackorders`} className="w-full sm:w-[280px]">
                  <Button className="w-full rounded-[80px] bg-[#E87A3F] px-6 py-6 text-lg font-medium text-white hover:bg-[#d96d34]">
                    <ArrowLeft className="mr-2 size-5" />
                    View My Orders
                  </Button>
                </Link>
              ) : (
                <Link href="/cart" className="w-full sm:w-[280px]">
                  <Button className="w-full rounded-[80px] bg-[#E87A3F] px-6 py-6 text-lg font-medium text-white hover:bg-[#d96d34]">
                    <ArrowLeft className="mr-2 size-5" />
                    Back to Cart
                  </Button>
                </Link>
              )}

              <Link href="/products" className="w-full sm:w-[280px]">
                <Button className="w-full rounded-[80px] border-2 border-[#E87A3F] bg-white px-6 py-6 text-lg font-medium text-[#E87A3F] hover:bg-[#FEF3EC]">
                  <ShoppingCart className="mr-2 size-5" />
                  Continue Shopping
                </Button>
              </Link>
            </div>

            {/* Support Link */}
            <div className="mt-8 text-sm text-gray-500">
              Need help?{" "}
              <Link href="/contactus" className="font-medium text-[#E87A3F] hover:underline">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  )
}
