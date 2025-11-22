"use client";

import EcommerceHeader from "@/components/ecommerce-header";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useRef, useEffect } from "react";

export default function TrackOrderPage() {
  const [showResults, setShowResults] = useState(false);
  const [showRatingPopup, setShowRatingPopup] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [orderData, setOrderData] = useState({
    orderId: "",
    email: "",
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setShowRatingPopup(false);
      }
    };

    if (showRatingPopup) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showRatingPopup]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("Selected file:", file);
    }
  };

  const handleTrackOrder = () => setShowResults(true);
  const handleBackToForm = () => setShowResults(false);

  const handleSuccessfulSubmission = () => {
    setShowRatingPopup(false);
    setShowReportPopup(false);
    setShowSuccessPopup(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccessPopup(false);
  };

  const [selectedRating, setSelectedRating] = useState(5);
  const [showDropdown, setShowDropdown] = useState(false);
  const [feedback, setFeedback] = useState("");

  const [reportData, setReportData] = useState({
    name: "",
    email: "",
    category: "",
    description: "",
  });

  return (
    <div className="min-h-screen bg-white">
      <EcommerceHeader />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        {/* Keep 1248px on desktop, fluid on smaller screens */}
        <div className="mx-auto w-full max-w-[1248px]">
          {!showResults ? (
            <>
              {/* Track Order Section */}
              <div className="h-auto lg:h-[176px]">
                <h1 className="mb-3 text-2xl font-bold text-black sm:text-3xl lg:mb-4 lg:text-4xl">
                  Track Order
                </h1>
                <p className="text-sm text-gray-600 sm:text-base">
                  You'll find this ID on your receipt and in the confirmation
                  email we sent you.
                </p>
              </div>

              {/* Form Section */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
                {/* Order ID Input */}
                <div>
                  <label
                    htmlFor="orderId"
                    className="mb-2 block text-sm font-medium text-black"
                  >
                    Order ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="orderId"
                    placeholder="ID..."
                    value={orderData.orderId}
                    onChange={(e) =>
                      setOrderData({ ...orderData, orderId: e.target.value })
                    }
                    required
                    className="h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-[#E87A3F] focus:outline-none focus:ring-2 focus:ring-[#E87A3F] md:w-[612px]"
                  />
                </div>

                {/* Billing Email Input */}
                <div>
                  <label
                    htmlFor="billingEmail"
                    className="mb-2 block text-sm font-medium text-black"
                  >
                    Billing Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="billingEmail"
                    placeholder="Email address"
                    value={orderData.email}
                    onChange={(e) =>
                      setOrderData({ ...orderData, email: e.target.value })
                    }
                    required
                    className="h-11 w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-[#E87A3F] focus:outline-none focus:ring-2 focus:ring-[#E87A3F] md:w-[612px]"
                  />
                </div>
              </div>

              {/* Track Order Button */}
              <div className="flex justify-end">
                <Button
                  onClick={handleTrackOrder}
                  disabled={!orderData.orderId || !orderData.email}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold text-white sm:h-14 sm:w-[360px] sm:text-base transition-colors ${
                    !orderData.orderId || !orderData.email
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-[#E87A3F] hover:bg-[#d96d34]"
                  }`}
                >
                  <span>TRACK ORDER</span>
                  <ArrowRight className="size-5" />
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* Results Panel */}
              <div className="w-full rounded-lg border border-gray-200 bg-white lg:h-[956px]">
                <div className="border-b border-gray-200 px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
                  <button
                    onClick={handleBackToForm}
                    className="flex items-center text-sm text-gray-600 hover:text-gray-800 sm:text-base"
                  >
                    <ArrowLeft className="mr-2 size-5" />
                    <span className="font-medium">ORDER DETAILS</span>
                  </button>
                </div>

                <div className="px-4 py-6 sm:px-6 lg:px-8">
                  {/* Order Summary */}
                  <div className="mb-6 w-full rounded-lg border border-gray-200 p-4 sm:p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h1 className="mb-1 text-xl font-semibold text-black sm:mb-2 sm:text-2xl">
                          #96459761
                        </h1>
                        <p className="text-sm text-gray-600 sm:text-base">
                          3 Products • Order Placed in 17 Jan, 2025 at 7:32 PM
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-2xl font-bold text-[#E87A3F] sm:text-3xl">
                          $1199.00
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expected Arrival */}
                  <p className="mb-6 text-sm text-gray-600 sm:mb-8 sm:text-base">
                    Order expected arrival{" "}
                    <span className="font-semibold text-black">
                      30 MAY, 2025
                    </span>
                  </p>

                  {/* Progress Line */}
                  <div className="relative mb-10 sm:mb-12">
                    {/* Line wrapper keeps desktop width, fluid on smaller */}
                    <div className="absolute left-1/2 top-4 h-2 w-full max-w-[702px] -translate-x-1/2 rounded-full bg-gray-300">
                      <div className="h-full w-1/3 rounded-full bg-[#E87A3F]"></div>
                    </div>

                    {/* Steps */}
                    <div className="mx-auto flex w-full max-w-[702px] justify-between">
                      {/* Order Placed */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative z-10 flex size-8 items-center justify-center rounded-full bg-[#E87A3F]">
                          <svg
                            className="size-4 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="my-2">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Notebook-cfu77dMfurOMfxZEMv9ggthXOfRNGu.png"
                            alt="Order Placed"
                            className="size-7 sm:size-8"
                          />
                        </div>
                        <span className="text-xs text-gray-600 sm:text-sm">
                          Order Placed
                        </span>
                      </div>

                      {/* Packaging */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative z-10 flex size-8 items-center justify-center rounded-full bg-[#E87A3F]">
                          <svg
                            className="size-4 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="my-2">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Package-mUViTX4Y5TdrYjObWpjHKyLbrmUpWT.png"
                            alt="Packaging"
                            className="size-7 sm:size-8"
                          />
                        </div>
                        <span className="text-xs text-gray-600 sm:text-sm">
                          Packaging
                        </span>
                      </div>

                      {/* On The Road */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative z-10 size-8 rounded-full border-2 border-gray-300 bg-white" />
                        <div className="my-2">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Truck-wtWa1UGpJJFUDdl3AEfbXXj6xikWtZ.png"
                            alt="On The Road"
                            className="size-7 opacity-50 sm:size-8"
                          />
                        </div>
                        <span className="text-xs text-gray-600 sm:text-sm">
                          On The Road
                        </span>
                      </div>

                      {/* Delivered */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative z-10 size-8 rounded-full border-2 border-gray-300 bg-white" />
                        <div className="my-2">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Handshake-e2WEFDI8dAmmGqUPLJUqDkscFs4j3q.png"
                            alt="Delivered"
                            className="size-7 opacity-50 sm:size-8"
                          />
                        </div>
                        <span className="text-xs text-gray-600 sm:text-sm">
                          Delivered
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Order Activity */}
                  <div className="mb-8">
                    <h3 className="mb-4 text-base font-semibold text-black sm:mb-6 sm:text-lg">
                      Order Activity
                    </h3>

                    <div className="space-y-5 sm:space-y-6">
                      {/* Activity Item 1 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon-sHMLoRycd0GJFYMDujPFbgAB133t3g.png"
                          alt="Delivered"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Your order has been delivered. Thank you for
                            shopping at Soukloop!
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>

                      {/* Activity Item 2 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon%20%283%29-clofvlbN20UgFAbQhdYs08c92Lqpoy.png"
                          alt="Pickup"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Our delivery man [name] Has picked-up your order for
                            delivery.
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>

                      {/* Activity Item 3 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon%20%282%29-OgxBtCsfRfo2H0qj2S0IOFZrrfS49n.png"
                          alt="Hub"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Your order has reached at last mile hub.
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>

                      {/* Activity Item 4 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon%20%284%29-t9GKw262La8ne4vZnAXYzDGJnnbb1e.png"
                          alt="On the way"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Your order on the way to [last mile] hub.
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>

                      {/* Activity Item 5 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon%20%285%29-7dx7N2CiCfDbVqFWS8SsfmwH47Jlv2.png"
                          alt="Verified"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Your order is successfully verified.
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>

                      {/* Activity Item 6 */}
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Icon%20%286%29-fEDzbFI5xukKUGC4ueDjaTNz9kDTTJ.png"
                          alt="Confirmed"
                          className="size-10 shrink-0 sm:size-12"
                        />
                        <div>
                          <p className="text-sm font-medium text-black sm:text-base">
                            Your order has been confirmed.
                          </p>
                          <p className="text-xs text-gray-500 sm:text-sm">
                            25 May, 2025 at 7:32 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 flex flex-row items-stretch justify-end gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button className="h-12 w-full rounded-full bg-orange-100 text-[12px] font-medium text-[#e8642c] sm:h-14 sm:w-[242px]">
                  Marked as delivered
                </button>
                <Button
                  onClick={() => setShowRatingPopup(true)}
                  className="flex items-center justify-center space-x-2 bg-[#e8642c] font-medium text-white hover:bg-[#d96d34]"
                  style={{
                    width: "242px",
                    height: "56px",
                    borderRadius: "50px",
                  }}
                >
                  <span>Leave a Rating</span>
                  <span className="text-xl">+</span>
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
      {/* Rating Popup Modal */}
      {showRatingPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            ref={modalRef}
            className="bg-white p-8 shadow-lg"
            style={{
              borderRadius: "16px",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          >
            <div className="mb-6">
              <h2 className="mb-8 text-xl font-bold text-black">
                BILLING ADDRESS
              </h2>

              {/* Rating Section */}
              <div className="mb-6">
                <label className="mb-4 block text-lg font-medium text-black">
                  Rating
                </label>

                <div className="relative w-[424px]">
                  <button
                    type="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-700 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                    style={{ height: "44px", borderRadius: "8px" }}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {[...Array(selectedRating)].map((_, i) => (
                          <svg
                            key={i}
                            className="size-5 text-[#e8642c]"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-gray-600">
                        {selectedRating} Star Rating
                      </span>
                    </div>
                    <svg
                      className={`size-5 text-gray-400 transition-transform ${
                        showDropdown ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div className="absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-md">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <div
                          key={rating}
                          onClick={() => {
                            setSelectedRating(rating);
                            setShowDropdown(false);
                          }}
                          className="flex cursor-pointer items-center justify-between px-4 py-2 hover:bg-orange-50"
                        >
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              {[...Array(rating)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="size-5 text-[#e8642c]"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-gray-700">
                              {rating} Stars
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Feedback Section */}
              <div className="mb-8">
                <label className="mb-4 block text-lg font-medium text-black">
                  Feedback
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Write down your feedback about our product & services"
                  className="w-full resize-none border border-gray-300 bg-white px-4 py-3 text-gray-700 placeholder:text-gray-400 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                  style={{
                    width: "424px",
                    height: "124px",
                    borderRadius: "8px",
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between space-x-4">
                <button
                  onClick={() => setShowReportPopup(true)}
                  className="bg-orange-100 font-medium text-[#e8642c]"
                  style={{
                    width: "204px",
                    height: "56px",
                    borderRadius: "50px",
                  }}
                >
                  REPORT
                </button>
                <button
                  onClick={handleSuccessfulSubmission}
                  className="bg-[#e8642c] font-medium text-white hover:bg-[#d96d34]"
                  style={{
                    width: "204px",
                    height: "56px",
                    borderRadius: "50px",
                  }}
                >
                  SUBMIT REVIEW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Popup Modal */}
      {showReportPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            className="overflow-y-auto bg-white p-8 shadow-lg"
            style={{
              width: "640px",
              height: "auto",
              borderRadius: "16px",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          >
            <h2 className="mb-4 text-3xl font-bold text-black">Report Issue</h2>
            <p className="mb-8 text-gray-600">
              Report any issue about an order, product, or seller and upload
              details for review.
            </p>

            {/* Name Input */}
            <div className="mb-6">
              <label className="mb-3 block text-lg font-medium text-black">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={reportData.name}
                onChange={(e) =>
                  setReportData({ ...reportData, name: e.target.value })
                }
                placeholder="Enter Your Name"
                required
                className="border border-gray-300 bg-white px-4 py-3 text-gray-700 placeholder:text-gray-400 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                style={{ width: "576px", height: "56px", borderRadius: "10px" }}
              />
            </div>

            {/* Email Input */}
            <div className="mb-6">
              <label className="mb-3 block text-lg font-medium text-black">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={reportData.email}
                onChange={(e) =>
                  setReportData({ ...reportData, email: e.target.value })
                }
                placeholder="Enter Your Email"
                required
                className="border border-gray-300 bg-white px-4 py-3 text-gray-700 placeholder:text-gray-400 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                style={{ width: "576px", height: "56px", borderRadius: "10px" }}
              />
            </div>

            {/* Issue Category Input */}
            <div className="mb-6">
              <label className="mb-3 block text-lg font-medium text-black">
                Issue Category <span className="text-red-500">*</span>
              </label>
              <select
                value={reportData.category}
                onChange={(e) =>
                  setReportData({ ...reportData, category: e.target.value })
                }
                required
                className="appearance-none border border-gray-300 bg-white px-4 py-3 text-gray-700 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                style={{ width: "576px", height: "56px", borderRadius: "10px" }}
              >
                <option value="">Select Category</option>
                <option value="order">Order Issue</option>
                <option value="product">Product Issue</option>
                <option value="payment">Payment Issue</option>
                <option value="seller">Seller Issue</option>
                <option value="delivery">Delivery Issue</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Describe Your Issue (Optional) */}
            <div className="mb-6">
              <label className="mb-3 block text-lg font-medium text-black">
                Describe Your Issue (Optional)
              </label>
              <textarea
                value={reportData.description}
                onChange={(e) =>
                  setReportData({ ...reportData, description: e.target.value })
                }
                placeholder="Type your message..."
                className="resize-none border border-gray-300 bg-white px-4 py-3 text-gray-700 placeholder:text-gray-400 focus:border-[#e8642c] focus:outline-none focus:ring-2 focus:ring-[#e8642c]"
                style={{
                  width: "576px",
                  height: "200px",
                  borderRadius: "10px",
                }}
              />
            </div>

            {/* Upload Image Section (Optional) */}
            <div className="mb-8">
              <label className="mb-3 block text-lg font-medium text-black">
                Upload Image [Optional]
              </label>
              <div
                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 p-6"
                style={{
                  width: "576px",
                  height: "234px",
                  borderRadius: "12px",
                }}
              >
                <div className="text-center">
                  <h3 className="mb-2 text-xl font-semibold text-black">
                    Add Supporting Images
                  </h3>
                  <p className="mb-6 text-gray-600">
                    Upload images to help resolve your issue faster
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <button
                    type="button"
                    className="bg-[#e8642c] font-medium text-white hover:bg-[#d96d34]"
                    style={{
                      width: "74px",
                      height: "40px",
                      borderRadius: "20px",
                    }}
                    onClick={handleClick}
                  >
                    Upload
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setShowReportPopup(false)}
                className="bg-orange-100 font-medium text-[#e8642c] hover:bg-orange-200"
                style={{ width: "200px", height: "56px", borderRadius: "50px" }}
              >
                Cancel
              </button>
              <button
                onClick={handleSuccessfulSubmission}
                disabled={
                  !reportData.name || !reportData.email || !reportData.category
                }
                className={`font-medium text-white ${
                  !reportData.name || !reportData.email || !reportData.category
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-[#e8642c] hover:bg-[#d96d34]"
                }`}
                style={{ width: "200px", height: "56px", borderRadius: "50px" }}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup Modal */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            className="relative bg-white p-8 shadow-lg"
            style={{
              width: "500px",
              height: "380px",
              borderRadius: "16px",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseSuccess}
              className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-black text-white hover:bg-gray-800"
            >
              <svg
                className="size-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex h-full flex-col items-center justify-center text-center">
              {/* Success Icon */}
              <div className="mb-8 flex size-20 items-center justify-center rounded-full bg-orange-100">
                <svg
                  className="size-10 text-[#e8642c]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              {/* Success Message */}
              <h2 className="mb-4 text-3xl font-bold text-black">
                Review Submitted
              </h2>
              <p className="mb-8 px-4 text-gray-600">
                Your review has been submitted successfully. It will be visible
                after approval.
              </p>

              {/* Done Button */}
              <button
                onClick={handleCloseSuccess}
                className="bg-[#e8642c] font-medium text-white hover:bg-[#d96d34]"
                style={{ width: "436px", height: "56px", borderRadius: "50px" }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
      <FooterSection />
    </div>
  );
}
