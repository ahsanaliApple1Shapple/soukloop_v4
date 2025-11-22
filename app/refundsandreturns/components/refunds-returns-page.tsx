"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, Tag, Calendar } from "lucide-react";

export default function RefundsReturnsPage() {
  const [orderStatus, setOrderStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("Selected photo:", file.name);
    }
  };

  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const [item, setItem] = useState("");
  const [reason, setReason] = useState("");
  const [comments, setComments] = useState("");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Left Column - Main Form */}
          <div className="order-2 lg:order-1 lg:col-span-2">
            <div className="rounded-lg bg-white p-8">
              <h1 className="mb-2 text-3xl font-bold text-gray-900">
                Refunds & Returns
              </h1>
              <p className="mb-8 text-gray-600">
                We're here to make returns easy and stress-free.
              </p>

              <div className="space-y-6">
                {/* Order ID */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Order ID <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="Enter your order ID"
                    required
                    className="h-12 w-full rounded-lg border border-gray-300 px-4 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]"
                  />
                </div>

                {/* Email or Phone Number */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Email or Phone Number{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Enter your email or phone number"
                    required
                    className="h-12 w-full rounded-lg border border-gray-300 px-4 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]"
                  />
                </div>

                {/* Item(s) being returned */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Item(s) being returned{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <Select value={item} onValueChange={setItem} required>
                    <SelectTrigger className="h-12 w-full rounded-lg border border-gray-300 px-4 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]">
                      <SelectValue placeholder="Select items" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="item1">Item 1</SelectItem>
                      <SelectItem value="item2">Item 2</SelectItem>
                      <SelectItem value="item3">Item 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Reason for return */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Reason for return <span className="text-red-500">*</span>
                  </label>
                  <Select value={reason} onValueChange={setReason} required>
                    <SelectTrigger className="h-12 w-full rounded-lg border border-gray-300 px-4 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]">
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="defective">Defective item</SelectItem>
                      <SelectItem value="wrong-size">Wrong size</SelectItem>
                      <SelectItem value="not-as-described">
                        Not as described
                      </SelectItem>
                      <SelectItem value="changed-mind">
                        Changed my mind
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional comments (optional) */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Additional comments (optional)
                  </label>
                  <Textarea
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Please provide any additional details..."
                    className="min-h-[120px] w-full resize-none rounded-lg border border-gray-300 px-4 py-3 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]"
                  />
                </div>

                {/* Upload Photo Section (optional) */}
                <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
                  <h3 className="mb-2 text-lg font-medium text-gray-900">
                    Upload a photo of the return item (optional)
                  </h3>
                  <p className="mb-4 text-gray-600">
                    Drag and drop or click to upload
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    className="h-[40px] w-[84px] rounded-[20px] border-[#E87A3F] bg-transparent text-[#E87A3F] hover:bg-[#E87A3F] hover:text-white"
                    onClick={handleClick}
                  >
                    Upload
                  </Button>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end pt-6">
                  <Button
                    disabled={!orderId || !contact || !item || !reason}
                    className={`h-[56px] w-[209px] rounded-[50px] text-base font-medium text-white transition-colors ${
                      !orderId || !contact || !item || !reason
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-[#E87A3F] hover:bg-[#d96d34]"
                    }`}
                  >
                    Submit Return Request
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar (shows first on mobile, same place on desktop) */}
          <div className="order-1 space-y-8 lg:order-2">
            {/* Return Policy Summary */}
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-bold text-gray-900">
                Return Policy Summary
              </h2>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                    <Calendar className="size-4 text-[#E87A3F]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 mt-1">
                      24-hr return timeframe
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                    <Tag className="size-4 text-[#E87A3F]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 mt-1">
                      Items must be unworn and with tags
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                    <Clock className="size-4 text-[#E87A3F]" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 mt-1">
                      Refunds within 7-10 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Check Return Status */}
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-bold text-gray-900">
                Check Return Status
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-900">
                    Order ID
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter your order ID"
                    value={orderStatus}
                    onChange={(e) => setOrderStatus(e.target.value)}
                    className="h-10 w-full rounded-lg border border-gray-300 px-3 focus:border-[#E87A3F] focus:ring-2 focus:ring-[#E87A3F]"
                  />
                </div>

                <div className="flex justify-end">
                  <Button className="h-[40px] w-[113px] rounded-[20px] bg-[#E87A3F] text-sm font-medium text-white hover:bg-[#d96d34]">
                    Check Status
                  </Button>
                </div>

                <div className="pt-2">
                  <p className="text-sm text-gray-600">Status: Pending</p>
                </div>
              </div>
            </div>
          </div>
          {/* /Right Column */}
        </div>
      </div>
    </div>
  );
}
