"use client";

import { useState } from "react";
import {
  Minus,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { useCart as useCartBackend } from "@/src/hooks/useCart";
import { useCart as useCartContext } from "../../context/CartContext";

interface CartPageProps {
  onNext: () => void;
}

export default function CartPage({ onNext }: CartPageProps) {
  // ✅ Local context handlers (from Code 1)
  const { increaseQty, decreaseQty, removeFromCart } = useCartContext();

  const [selectedShippingTime, setSelectedShippingTime] = useState("free");

  // ✅ Local dummy items (for fallback)
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Premium Leather Bag",
      description: "A timeless striped design...",
      image: "/premium-brown-leather-bag.png",
      price: 19.0,
      quantity: 1,
    },
    {
      id: 2,
      name: "Premium Pink Leather Bag",
      description: "A timeless striped design...",
      image: "/premium-pink-leather-bag.png",
      price: 19.0,
      quantity: 1,
    },
    {
      id: 3,
      name: "Premium Gray Leather Bag",
      description: "A timeless striped design...",
      image: "/premium-gray-leather-bag.png",
      price: 39.0,
      quantity: 1,
    },
  ]);

  const handleIncrement = (id: number) =>
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

  const handleDecrement = (id: number) =>
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );

  const handleRemove = (id: number) =>
    setCartItems((prev) => prev.filter((item) => item.id !== id));

  const subtotalLocal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shippingCostLocal =
    selectedShippingTime === "free"
      ? 0
      : selectedShippingTime === "express"
      ? 15
      : 25;
  const totalLocal = subtotalLocal + shippingCostLocal;

  // ✅ Backend hook (from Code 2)
  const {
    cart,
    isLoading,
    isError,
    error,
    updateItem,
    removeItem,
    getTotalPrice,
  } = useCartBackend();

  const [shippingMethod, setShippingMethod] = useState("free");
  const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);
  const [removingItemId, setRemovingItemId] = useState<string | null>(null);

  const shippingCosts = {
    free: 0,
    express: 1500,
    pickup: 2100,
  };

  const handleUpdateQuantity = async (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setUpdatingItemId(itemId);
    try {
      await updateItem(itemId, newQty);
    } catch (err) {
      console.error("Failed to update item:", err);
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    setRemovingItemId(itemId);
    try {
      await removeItem(itemId);
    } catch (err) {
      console.error("Failed to remove item:", err);
    } finally {
      setRemovingItemId(null);
    }
  };

  const subtotalBackend = getTotalPrice();
  const shippingCostBackend =
    shippingCosts[shippingMethod as keyof typeof shippingCosts];
  const totalBackend = subtotalBackend + shippingCostBackend;

  // ✅ Choose source (backend preferred)
  const useBackend = cart?.items && cart.items.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-8 text-center text-4xl font-bold">Cart</h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* === CART ITEMS SECTION === */}
          <div className="lg:col-span-2">
            <div className="rounded-lg bg-white p-6">
              {/* Loading */}
              {isLoading && (
                <div className="flex h-64 items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="size-10 animate-spin text-[#E87A3F]" />
                    <p className="text-gray-600">Loading cart...</p>
                  </div>
                </div>
              )}

              {/* Error */}
              {isError && !isLoading && (
                <div className="flex h-64 items-center justify-center">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <AlertCircle className="size-10 text-red-500" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        Failed to load cart
                      </p>
                      <p className="text-sm text-gray-600">
                        {error?.message || "Please try again later"}
                      </p>
                    </div>
                    <Button
                      onClick={() => window.location.reload()}
                      className="bg-[#E87A3F] hover:bg-[#d96d34]"
                    >
                      Retry
                    </Button>
                  </div>
                </div>
              )}

              {/* Empty */}
              {!isLoading &&
                !isError &&
                (!useBackend || cart.items.length === 0) && (
                  <div className="flex h-64 items-center justify-center">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <ShoppingBag className="size-16 text-gray-300" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          Your cart is empty
                        </p>
                        <p className="text-sm text-gray-600">
                          Add some products to get started
                        </p>
                      </div>
                      <Button
                        onClick={() => (window.location.href = "/products")}
                        className="bg-[#E87A3F] hover:bg-[#d96d34]"
                      >
                        Browse Products
                      </Button>
                    </div>
                  </div>
                )}

              {/* Items */}
              {!isLoading &&
                !isError &&
                (useBackend ? (
                  <>
                    {/* Table Header */}
                    <div className="hidden grid-cols-4 gap-4 border-b border-gray-200 pb-4 text-sm font-medium text-gray-600 md:grid">
                      <div>Product</div>
                      <div className="text-center">Quantity</div>
                      <div className="text-center">Price</div>
                      <div className="text-center">Subtotal</div>
                    </div>

                    {/* Items */}
                    <div className="mt-6 space-y-6">
                      {cart.items.map((item) => {
                        const isUpdating = updatingItemId === item.id;
                        const isRemoving = removingItemId === item.id;
                        const sub = item.priceCents * item.quantity;

                        return (
                          <div
                            key={item.id}
                            className={`grid grid-cols-1 items-center gap-4 border-b py-2 md:grid-cols-4 md:gap-6 md:border-b-0 ${
                              isRemoving ? "opacity-50" : ""
                            }`}
                          >
                            {/* Product */}
                            <div className="flex items-start space-x-4">
                              <div className="relative size-20 shrink-0 rounded-lg bg-gray-100">
                                <Image
                                  src="/premium-brown-leather-bag.png"
                                  alt="Product"
                                  fill
                                  className="rounded-lg object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1 space-y-2">
                                <h3 className="text-sm font-bold leading-tight">
                                  Product ID: {item.productId}
                                </h3>
                                <p className="text-xs text-gray-500">
                                  Vendor: {item.vendorId}
                                </p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-24 p-0 font-normal text-[#E87A3F]"
                                  onClick={() => handleRemoveItem(item.id)}
                                  disabled={isRemoving}
                                >
                                  <Trash2 className="mr-1 size-4" />
                                  {isRemoving ? "Removing..." : "Remove"}
                                </Button>
                              </div>
                            </div>

                            {/* Quantity */}
                            <div className="flex items-center justify-between md:justify-center">
                              <span className="mr-3 text-xs text-gray-500 md:hidden">
                                Qty
                              </span>
                              <div className="flex items-center space-x-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="size-8 bg-transparent"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.id,
                                      item.quantity - 1
                                    )
                                  }
                                  disabled={isUpdating || item.quantity <= 1}
                                >
                                  <Minus className="size-4" />
                                </Button>
                                <span className="w-8 text-center">
                                  {isUpdating ? (
                                    <Loader2 className="size-4 animate-spin" />
                                  ) : (
                                    item.quantity
                                  )}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="size-8 bg-transparent"
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item.id,
                                      item.quantity + 1
                                    )
                                  }
                                  disabled={isUpdating}
                                >
                                  <Plus className="size-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Price & Subtotal */}
                            <div className="text-center font-medium">
                              ${(item.priceCents / 100).toFixed(2)}
                            </div>
                            <div className="text-center font-medium">
                              ${(sub / 100).toFixed(2)}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  // Local cart
                  <>
                    <div className="hidden grid-cols-4 gap-4 border-b border-gray-200 pb-4 text-sm font-medium text-gray-600 md:grid">
                      <div>Product</div>
                      <div className="text-center">Quantity</div>
                      <div className="text-center">Price</div>
                      <div className="text-center">Subtotal</div>
                    </div>

                    <div className="mt-6 space-y-6">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="grid grid-cols-1 items-center gap-4 border-b py-4 md:grid-cols-4 md:gap-6 md:border-b-0"
                        >
                          <div className="flex items-start space-x-4">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="size-20 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="text-sm font-bold">{item.name}</h3>
                              <p className="text-xs text-gray-500">
                                {item.description}
                              </p>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemove(item.id)}
                                className="h-8 w-24 p-0 font-normal text-[#E87A3F]"
                              >
                                <Trash2 className="mr-1 size-4" /> Remove
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-center">
                            <span className="mr-3 text-xs text-gray-500 md:hidden">
                              Qty
                            </span>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="size-8 bg-transparent"
                                onClick={() => handleDecrement(item.id)}
                              >
                                <Minus className="size-4" />
                              </Button>
                              <span className="w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="size-8 bg-transparent"
                                onClick={() => handleIncrement(item.id)}
                              >
                                <Plus className="size-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="text-center font-medium">
                            ${item.price.toFixed(2)}
                          </div>
                          <div className="text-center font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ))}
            </div>
          </div>

          {/* === CART SUMMARY === */}
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-semibold">Cart Summary</h2>

              <RadioGroup
                value={useBackend ? shippingMethod : selectedShippingTime}
                onValueChange={
                  useBackend ? setShippingMethod : setSelectedShippingTime
                }
                className="mb-6 space-y-4"
              >
                {/* === Free Shipping === */}
                <div
                  onClick={() =>
                    (useBackend ? setShippingMethod : setSelectedShippingTime)(
                      "free"
                    )
                  }
                  className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-lg border p-4 md:w-[350px] ${
                    (useBackend ? shippingMethod : selectedShippingTime) ===
                    "free"
                      ? "border-[#E87A3F] bg-[#FEF3EC]"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="free" id="free" />
                    <Label htmlFor="free">Free shipping</Label>
                  </div>
                  <span className="font-medium">$0.00</span>
                </div>

                {/* === Express Shipping === */}
                <div
                  onClick={() =>
                    (useBackend ? setShippingMethod : setSelectedShippingTime)(
                      "express"
                    )
                  }
                  className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-lg border p-4 md:w-[350px] ${
                    (useBackend ? shippingMethod : selectedShippingTime) ===
                    "express"
                      ? "border-[#E87A3F] bg-[#FEF3EC]"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="express" id="express" />
                    <Label htmlFor="express">Express shipping</Label>
                  </div>
                  <span className="font-medium">+$15.00</span>
                </div>

                {/* === Pick Up === */}
                <div
                  onClick={() =>
                    (useBackend ? setShippingMethod : setSelectedShippingTime)(
                      "pickup"
                    )
                  }
                  className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-lg border p-4 md:w-[350px] ${
                    (useBackend ? shippingMethod : selectedShippingTime) ===
                    "pickup"
                      ? "border-[#E87A3F] bg-[#FEF3EC]"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup">Pick Up</Label>
                  </div>
                  <span className="font-medium">$21.00</span>
                </div>

                {/* === Express Faster Shipping (only frontend mode) === */}
                {!useBackend && (
                  <div
                    onClick={() => setSelectedShippingTime("express-faster")}
                    className={`flex h-[52px] w-full cursor-pointer items-center justify-between rounded-lg border p-4 md:w-[350px] ${
                      selectedShippingTime === "express-faster"
                        ? "border-[#E87A3F] bg-[#FEF3EC]"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem
                        value="express-faster"
                        id="express-faster"
                      />
                      <Label htmlFor="express-faster">
                        Express faster shipping
                      </Label>
                    </div>
                    <span className="font-medium">+$25.00</span>
                  </div>
                )}
              </RadioGroup>

              <div className="mb-6 space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">
                    $
                    {useBackend
                      ? (subtotalBackend / 100).toFixed(2)
                      : subtotalLocal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium">
                    $
                    {useBackend
                      ? (shippingCostBackend / 100).toFixed(2)
                      : shippingCostLocal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-3 text-xl font-semibold">
                  <span>Total</span>
                  <span>
                    $
                    {useBackend
                      ? (totalBackend / 100).toFixed(2)
                      : totalLocal.toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                onClick={onNext}
                disabled={
                  (useBackend && (!cart?.items || cart.items.length === 0)) ||
                  isLoading
                }
                className="mx-auto block h-[52px] w-full rounded-lg bg-[#E87A3F] text-lg font-medium text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50 md:w-[350px]"
              >
                Checkout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
