"use client";

import React, { useState, useRef, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, TrendingDown, X } from "lucide-react";
import Link from "next/link";

/**
 * Full UserDashboard with editable Account, Billing, and Card sections.
 * - Local state handles edits (swap with API calls later).
 * - Modal opens on "Edit", Save updates, Cancel closes.
 */

export default function UserDashboard() {
  // state data
  const [account, setAccount] = useState({
    avatar: "/user-profile.png",
    name: "User Name",
    location: "Location",
    email: "info@gmail.com",
    shopName: "online clothing",
    phone: "+44-1223-1544",
  });

  const [billing, setBilling] = useState({
    fullname: "USER NAME",
    address:
      "Westfield Grove, Ward No. 07, Lane No. 22/B, House No. 548A, Flat No. 3C, Kensington - 1945, United Kingdom",
    phone: "+44-1223-1544",
    email: "info@gmail.com",
  });

  const [card, setCard] = useState({
    number: "123456789102",
    expiry: "03/28",
    cvv: "723",
  });

  const closeModal = () => setOpenModal(null);

  const saveAccount = () => {
    console.log("Account Info Saved:", acctForm);
    closeModal();
  };

  const saveBilling = () => {
    console.log("Billing Info Saved:", billingForm);
    closeModal();
  };

  const saveCard = () => {
    console.log("Card Info Saved:", cardForm);
    closeModal();
  };

  // modal controls
  const [openModal, setOpenModal] = useState<
    null | "account" | "billing" | "card"
  >(null);
  const [acctForm, setAcctForm] = useState(account);
  const [billingForm, setBillingForm] = useState(billing);
  const [cardForm, setCardForm] = useState(card);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const validEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || "");
  const maskCard = (digits: string) => {
    const clean = digits.replace(/\D/g, "");
    if (clean.length <= 4) return clean;
    const last4 = clean.slice(-4);
    return "•••• •••• •••• " + last4;
  };

  // const handleOpen = (type: "account" | "billing" | "card") => {
  //   if (type === "account") setAcctForm(account);
  //   if (type === "billing") setBillingForm(billing);
  //   if (type === "card") setCardForm(card);
  //   setOpenModal(type);
  // };
  // const closeModal = () => setOpenModal(null);

  // const saveAccount = () => {
  //   if (!validEmail(acctForm.email)) return alert("Enter valid email");
  //   setAccount(acctForm);
  //   closeModal();
  // };
  // const saveBilling = () => {
  //   if (!validEmail(billingForm.email)) return alert("Enter valid email");
  //   setBilling(billingForm);
  //   closeModal();
  // };
  // const saveCard = () => {
  //   setCard(cardForm);
  //   closeModal();
  // };
  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setAcctForm((s) => ({ ...s, avatar: url }));
  };

  const [activeTab, setActiveTab] = useState<
    "All" | "To_Ship" | "Delivered" | "Reviews"
  >("All");

  // Dummy orders data
  const orders = [
    {
      id: "#3456_768",
      date: "October 17, 2023",
      status: "To_Ship",
      statusClass: "text-[#E87A3F]",
      price: "$1234.00",
    },
    {
      id: "#3456_769",
      date: "October 17, 2023",
      status: "Delivered",
      statusClass: "text-green-500",
      price: "$1234.00",
    },
    {
      id: "#3456_980",
      date: "October 11, 2023",
      status: "Delivered",
      statusClass: "text-green-500",
      price: "$345.00",
    },
    {
      id: "#3456_120",
      date: "August 24, 2023",
      status: "Delivered",
      statusClass: "text-green-500",
      price: "$2345.00",
    },
    {
      id: "#3456_030",
      date: "August 12, 2023",
      status: "Delivered",
      statusClass: "text-green-500",
      price: "$845.00",
    },
    {
      id: "#3456_888",
      date: "July 15, 2023",
      status: "Reviews",
      statusClass: "text-purple-500",
      price: "$129.00",
    },
  ];

  // Filter orders based on tab
  const filteredOrders =
    activeTab === "All" ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Title */}
        <h1 className="mb-8 w-full max-w-[1248px] self-start text-4xl font-bold text-black lg:ml-14">
          User Dashboard
        </h1>

        {/* Stats Cards */}
        <div className="mb-8 grid w-full max-w-[1248px] grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:h-[161px] lg:grid-cols-3">
          {/* Total Orders */}
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex flex-col">
              <p className="mb-1 text-sm text-gray-600">Total Order</p>
              <p className="mb-2 text-3xl font-bold text-black">54</p>
              <div className="flex items-center">
                <TrendingDown className="mr-1 size-4 text-red-500" />
                <span className="text-sm text-red-500">
                  4.3% Down from yesterday
                </span>
              </div>
            </div>
            <div>
              <img
                src="/icons/total-orders.png"
                alt="Total Orders"
                className="size-12"
              />
            </div>
          </div>

          {/* Pending Orders */}
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex flex-col">
              <p className="mb-1 text-sm text-gray-600">Pending Orders</p>
              <p className="mb-2 text-3xl font-bold text-black">02</p>
              <div className="flex items-center">
                <TrendingUp className="mr-1 size-4 text-teal-500" />
                <span className="text-sm text-teal-500">
                  1.8% Up from yesterday
                </span>
              </div>
            </div>
            <div>
              <img
                src="/icons/pending-orders.png"
                alt="Pending Orders"
                className="size-12"
              />
            </div>
          </div>

          {/* Spent on Purchase */}
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex flex-col">
              <p className="mb-1 text-sm text-gray-600">Spent on Purchase</p>
              <p className="mb-2 text-3xl font-bold text-black">$12,00</p>
              <div className="flex items-center">
                <TrendingUp className="mr-1 size-4 text-teal-500" />
                <span className="text-sm text-teal-500">
                  1.3% Up from past week
                </span>
              </div>
            </div>
            <div>
              <img
                src="/icons/spent-purchase.png"
                alt="Spent on Purchase"
                className="size-12"
              />
            </div>
          </div>
        </div>

        {/* Account Info & Billing */}
        <div className="mb-8 flex w-full max-w-[1248px] flex-col gap-6 lg:flex-row">
          {/* Account */}
          <div className="w-full rounded-lg border border-gray-200 bg-white lg:h-[242px] lg:w-[612px]">
            <div className="flex h-[42px] justify-between border-b border-gray-200 bg-gray-50 px-6">
              <h2 className="text-sm font-medium text-gray-700 mt-2">
                ACCOUNT INFO
              </h2>
              <Link href="/editprofile">
                <Button
                  variant="ghost"
                  className="text-[#E87A3F]"
                  // onClick={() => handleOpen("account")}
                >
                  Edit
                </Button>
              </Link>
            </div>
            <div className="p-6">
              <div className="mb-6 flex items-start space-x-4">
                <Avatar className="size-12">
                  <AvatarImage src={account.avatar} />
                  <AvatarFallback>UN</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{account.name}</h3>
                  <p className="text-sm text-gray-500">{account.location}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <b>Email:</b> {account.email}
                </div>
                <div>
                  <b>Shop:</b> {account.shopName}
                </div>
                <div>
                  <b>Phone:</b> {account.phone}
                </div>
              </div>
            </div>
          </div>

          {/* Billing */}
          <div className="w-full rounded-lg border border-gray-200 bg-white lg:h-[242px] lg:w-[612px]">
            <div className="flex h-[42px] justify-between border-b border-gray-200 bg-gray-50 px-6">
              <h2 className="text-sm font-medium text-gray-700 mt-2">
                BILLING ADDRESS
              </h2>
              <Link href="/editprofile?section=address-book">
                <Button
                  variant="ghost"
                  className="text-[#E87A3F]"
                  // onClick={() => handleOpen("billing")}
                >
                  Edit
                </Button>
              </Link>
            </div>
            <div className="p-6 space-y-2 text-sm">
              <div className="font-medium">{billing.fullname}</div>
              <div>{billing.address}</div>
              <div>
                <b>Phone:</b> {billing.phone}
              </div>
              <div>
                <b>Email:</b> {billing.email}
              </div>
            </div>
          </div>
        </div>

        {/* Card Info */}
        <div className="mb-8 w-full max-w-[1248px] rounded-lg border border-gray-200 bg-white lg:mr-[637px] lg:h-[174px] lg:w-[612px]">
          <div className="flex h-[42px] justify-between border-b border-gray-200 bg-gray-50 px-6">
            <h2 className="text-sm font-medium text-gray-700 mt-2">
              CARD INFO
            </h2>
            <Link href="/editprofile?section=payment-methods">
              <Button
                variant="ghost"
                className="text-[#E87A3F]"
                // onClick={() => handleOpen("card")}
              >
                Edit
              </Button>
            </Link>
          </div>
          <div className="p-6 space-y-2 text-sm">
            <div>
              <b>Card:</b> {maskCard(card.number)}
            </div>
            <div>
              <b>Expiry:</b> {card.expiry}
            </div>
            <div>
              <b>CVV:</b> •••
            </div>
          </div>
        </div>

        <div className="w-full overflow-hidden rounded-lg border border-gray-200 bg-white lg:h-[596px] lg:w-[1248px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4 sm:px-6">
            <h2 className="text-sm font-medium tracking-wide text-gray-700">
              ORDER HISTORY
            </h2>
            <Link href="/editprofile?section=my-orders">
              <Button
                variant="ghost"
                className="flex h-auto items-center p-0 text-[#E87A3F] hover:text-[#d96d34]"
              >
                <span className="mr-1 text-sm">View details</span>
                <span className="ml-1">→</span>
              </Button>
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-3 border-b border-gray-200 px-4 sm:gap-6 sm:px-6">
            {["All", "To_Ship", "Delivered", "Reviews"].map((tab) => (
              <button
                key={tab}
                className={`pb-3 pt-4 font-medium ${
                  activeTab === tab
                    ? "border-b-2 border-[#E87A3F] text-black"
                    : "text-gray-600 hover:text-black"
                }`}
                onClick={() => setActiveTab(tab as typeof activeTab)}
              >
                {tab === "To_Ship" ? "To ship" : tab}
              </button>
            ))}
          </div>

          {/* Table Header (Desktop) */}
          <div className="hidden grid-cols-4 gap-4 border-b border-gray-200 bg-gray-50 px-6 py-4 sm:grid">
            <div className="text-sm font-medium text-gray-600">Number ID</div>
            <div className="text-sm font-medium text-gray-600">Dates</div>
            <div className="text-sm font-medium text-gray-600">Status</div>
            <div className="text-sm font-medium text-gray-600">Price</div>
          </div>

          {/* Rows */}
          <div className="px-4 sm:px-6">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((item, i) => (
                <div
                  key={i}
                  className="border-b border-gray-100 py-4 last:border-0"
                >
                  {/* Desktop row */}
                  <div className="hidden grid-cols-4 gap-4 sm:grid">
                    <div className="font-medium text-black">{item.id}</div>
                    <div className="text-gray-600">{item.date}</div>
                    <div className={`${item.statusClass} font-medium`}>
                      {item.status}
                    </div>
                    <div className="font-medium text-black">{item.price}</div>
                  </div>

                  {/* Mobile row */}
                  <div className="flex flex-col space-y-2 text-sm sm:hidden">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Number ID</span>
                      <span className="font-medium text-black">{item.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date</span>
                      <span className="text-gray-900">{item.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status</span>
                      <span className={`${item.statusClass} font-medium`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price</span>
                      <span className="font-medium text-black">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-6 text-center text-sm text-gray-500">
                No orders found.
              </div>
            )}
          </div>
        </div>
        {/* Modal */}
        {openModal && (
          <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4">
            <div className="relative w-full max-w-lg rounded-2xl bg-white p-6">
              <button className="absolute right-4 top-4" onClick={closeModal}>
                <X />
              </button>

              {openModal === "account" && (
                <>
                  <h3 className="mb-4 text-lg font-semibold">Edit Account</h3>
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={acctForm.name}
                    onChange={(e) =>
                      setAcctForm({ ...acctForm, name: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={acctForm.location}
                    onChange={(e) =>
                      setAcctForm({ ...acctForm, location: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={acctForm.email}
                    onChange={(e) =>
                      setAcctForm({ ...acctForm, email: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={acctForm.shopName}
                    onChange={(e) =>
                      setAcctForm({ ...acctForm, shopName: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={acctForm.phone}
                    onChange={(e) =>
                      setAcctForm({ ...acctForm, phone: e.target.value })
                    }
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={closeModal}>
                      Cancel
                    </Button>
                    <Button onClick={saveAccount}>Save</Button>
                  </div>
                </>
              )}

              {openModal === "billing" && (
                <>
                  <h3 className="mb-4 text-lg font-semibold">Edit Billing</h3>
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={billingForm.fullname}
                    onChange={(e) =>
                      setBillingForm({
                        ...billingForm,
                        fullname: e.target.value,
                      })
                    }
                  />
                  <textarea
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={billingForm.address}
                    onChange={(e) =>
                      setBillingForm({
                        ...billingForm,
                        address: e.target.value,
                      })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={billingForm.phone}
                    onChange={(e) =>
                      setBillingForm({ ...billingForm, phone: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={billingForm.email}
                    onChange={(e) =>
                      setBillingForm({ ...billingForm, email: e.target.value })
                    }
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={closeModal}>
                      Cancel
                    </Button>
                    <Button onClick={saveBilling}>Save</Button>
                  </div>
                </>
              )}

              {openModal === "card" && (
                <>
                  <h3 className="mb-4 text-lg font-semibold">Edit Card</h3>
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={cardForm.number}
                    onChange={(e) =>
                      setCardForm({ ...cardForm, number: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={cardForm.expiry}
                    onChange={(e) =>
                      setCardForm({ ...cardForm, expiry: e.target.value })
                    }
                  />
                  <input
                    className="mb-2 w-full rounded border p-2 text-sm"
                    value={cardForm.cvv}
                    onChange={(e) =>
                      setCardForm({ ...cardForm, cvv: e.target.value })
                    }
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={closeModal}>
                      Cancel
                    </Button>
                    <Button onClick={saveCard}>Save</Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
