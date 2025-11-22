// "use client";

// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Plus, Minus, X, Loader2, AlertCircle } from "lucide-react";
// import { useCheckout } from "@/src/hooks/useOrders";
// import { useCart } from "@/src/hooks/useCart";
// import { usePayments } from "@/src/hooks/usePayments";
// import type { AddressDto } from "@/src/types/api";
// import Image from "next/image";

// interface CheckoutPageProps {
//   onNext: () => void;
//   onOrderComplete?: (orderId: string) => void;
// }

// export default function CheckoutPage({
//   onNext,
//   onOrderComplete,
// }: CheckoutPageProps) {
//   const { checkout } = useCheckout();
//   const { cart, isLoading: isCartLoading, getTotalPrice } = useCart();
//   const { stripeCheckout, paypalCheckout, cryptoCheckout } = usePayments();

//   const [isProcessing, setIsProcessing] = useState(false);
//   const [checkoutError, setCheckoutError] = useState<string | null>(null);
//   const [paymentMethod, setPaymentMethod] = useState("card");

//   // Shipping address form state
//   const [shippingAddress, setShippingAddress] = useState<AddressDto>({
//     firstName: "",
//     lastName: "",
//     company: "",
//     street: "",
//     city: "",
//     state: "",
//     zipCode: "",
//     country: "",
//     phone: "",
//   });

//   const handleInputChange = (field: keyof AddressDto, value: string) => {
//     setShippingAddress((prev) => ({ ...prev, [field]: value }));
//   };

//   const validateForm = (): boolean => {
//     const required: (keyof AddressDto)[] = [
//       "firstName",
//       "lastName",
//       "street",
//       "city",
//       "state",
//       "zipCode",
//       "country",
//     ];
//     for (const field of required) {
//       if (!shippingAddress[field]) {
//         setCheckoutError(
//           `Please fill in the ${field
//             .replace(/([A-Z])/g, " $1")
//             .toLowerCase()} field`
//         );
//         return false;
//       }
//     }
//     return true;
//   };

//   const handleCheckout = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setCheckoutError(null);

//     // Validate form
//     if (!validateForm()) {
//       return;
//     }

//     // Check if cart has items
//     if (!cart?.items || cart.items.length === 0) {
//       setCheckoutError("Your cart is empty");
//       return;
//     }

//     setIsProcessing(true);

//     try {
//       // Step 1: Create the order
//       const order = await checkout({ shippingAddr: shippingAddress });

//       if (!order) {
//         throw new Error("Failed to create order");
//       }

//       // Call onOrderComplete if provided
//       if (onOrderComplete) {
//         onOrderComplete(order.id);
//       }

//       // Step 2: Initiate payment based on selected method
//       try {
//         switch (paymentMethod) {
//           case "card":
//             // Stripe payment - will redirect to Stripe checkout
//             await stripeCheckout(order.id);
//             break;

//           case "paypal":
//             // PayPal payment - will redirect to PayPal approval
//             await paypalCheckout(order.id);
//             break;

//           case "crypto":
//             // Crypto payment - will redirect to crypto payment page
//             await cryptoCheckout(order.id);
//             break;

//           case "cash":
//             // Cash on delivery - no payment processing needed, go straight to success
//             window.location.href = `/cart/success?orderId=${order.id}`;
//             break;

//           default:
//             throw new Error("Invalid payment method selected");
//         }
//       } catch (paymentErr) {
//         console.error("Payment initiation failed:", paymentErr);
//         // Order created but payment failed - redirect to order page with error
//         setCheckoutError(
//           "Order created but payment failed. You can try paying from your orders page."
//         );
//         setTimeout(() => {
//           window.location.href = `/cart/success?orderId=${order.id}&paymentFailed=true`;
//         }, 3000);
//       }
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       setCheckoutError(
//         err instanceof Error
//           ? err.message
//           : "Failed to process checkout. Please try again."
//       );
//       setIsProcessing(false);
//     }
//     // Note: We don't set isProcessing to false here because we're redirecting
//   };

//   const subtotal = getTotalPrice();

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Checkout Header */}
//       <div className="bg-white py-8">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <h1 className="mb-8 text-center text-4xl font-bold">Check Out</h1>
//         </div>
//       </div>

//       {/* Checkout Content */}
//       <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
//         {/* Error Alert */}
//         {checkoutError && (
//           <div className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-800">
//             <AlertCircle className="size-5 shrink-0" />
//             <p className="text-sm">{checkoutError}</p>
//             <button
//               onClick={() => setCheckoutError(null)}
//               className="ml-auto text-red-600 hover:text-red-800"
//             >
//               <X className="size-5" />
//             </button>
//           </div>
//         )}

//         <form onSubmit={handleCheckout}>
//           <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
//             {/* Checkout Form */}
//             <div className="space-y-8 lg:col-span-2">
//               {/* Billing Information */}
//               <div className="rounded-lg bg-white p-6">
//                 <h2 className="mb-6 text-xl font-semibold">
//                   Shipping Information
//                 </h2>

//                 <div className="space-y-4">
//                   <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//                     <div>
//                       <Label
//                         htmlFor="firstName"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         First Name <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="firstName"
//                         placeholder="First name"
//                         className="mt-1"
//                         value={shippingAddress.firstName}
//                         onChange={(e) =>
//                           handleInputChange("firstName", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                     <div>
//                       <Label
//                         htmlFor="lastName"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Last Name <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="lastName"
//                         placeholder="Last name"
//                         className="mt-1"
//                         value={shippingAddress.lastName}
//                         onChange={(e) =>
//                           handleInputChange("lastName", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <Label
//                       htmlFor="company"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Company Name (Optional)
//                     </Label>
//                     <Input
//                       id="company"
//                       placeholder="Company name"
//                       className="mt-1"
//                       value={shippingAddress.company}
//                       onChange={(e) =>
//                         handleInputChange("company", e.target.value)
//                       }
//                     />
//                   </div>

//                   <div>
//                     <Label
//                       htmlFor="street"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Street Address <span className="text-red-500">*</span>
//                     </Label>
//                     <Input
//                       id="street"
//                       placeholder="123 Main St"
//                       className="mt-1"
//                       value={shippingAddress.street}
//                       onChange={(e) =>
//                         handleInputChange("street", e.target.value)
//                       }
//                       required
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
//                     <div>
//                       <Label
//                         htmlFor="country"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Country <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="country"
//                         placeholder="USA"
//                         className="mt-1"
//                         value={shippingAddress.country}
//                         onChange={(e) =>
//                           handleInputChange("country", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                     <div>
//                       <Label
//                         htmlFor="state"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         State <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="state"
//                         placeholder="CA"
//                         className="mt-1"
//                         value={shippingAddress.state}
//                         onChange={(e) =>
//                           handleInputChange("state", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                     <div>
//                       <Label
//                         htmlFor="city"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         City <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="city"
//                         placeholder="San Francisco"
//                         className="mt-1"
//                         value={shippingAddress.city}
//                         onChange={(e) =>
//                           handleInputChange("city", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                     <div>
//                       <Label
//                         htmlFor="zipCode"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Zip Code <span className="text-red-500">*</span>
//                       </Label>
//                       <Input
//                         id="zipCode"
//                         placeholder="94102"
//                         className="mt-1"
//                         value={shippingAddress.zipCode}
//                         onChange={(e) =>
//                           handleInputChange("zipCode", e.target.value)
//                         }
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <Label
//                       htmlFor="phone"
//                       className="text-sm font-medium text-gray-700"
//                     >
//                       Phone Number
//                     </Label>
//                     <Input
//                       id="phone"
//                       placeholder="+1 (555) 123-4567"
//                       className="mt-1"
//                       value={shippingAddress.phone}
//                       onChange={(e) =>
//                         handleInputChange("phone", e.target.value)
//                       }
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Payment Option */}
//               <div className="rounded-lg bg-white p-6">
//                 <h2 className="mb-6 text-xl font-semibold">Payment Option</h2>

//                 <div className="mx-auto flex w-full items-center justify-center rounded-lg border border-gray-200 p-6 lg:h-[144px] lg:w-[738px]">
//                   <RadioGroup
//                     value={paymentMethod}
//                     onValueChange={setPaymentMethod}
//                     className="flex w-full items-stretch justify-center gap-4 sm:gap-6"
//                   >
//                     {/* Cash on Delivery */}
//                     <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
//                       <img
//                         src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CurrencyDollar-FtQFHmEaQtePHH4dsKV2gizcN4b9YO.png"
//                         alt="Cash on Delivery"
//                         className="size-10 sm:size-12"
//                       />
//                       <Label
//                         htmlFor="cash"
//                         className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
//                       >
//                         Cash on Delivery
//                       </Label>
//                       <RadioGroupItem
//                         value="cash"
//                         id="cash"
//                         className="mt-1 sm:mt-2"
//                       />
//                     </div>

//                     {/* PayPal */}
//                     <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
//                       <img
//                         src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image%209-byroNcit4cQwRgjUe2O58o49qkeAhx.png"
//                         alt="PayPal"
//                         className="size-10 sm:size-12"
//                       />
//                       <Label
//                         htmlFor="paypal"
//                         className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
//                       >
//                         Paypal
//                       </Label>
//                       <RadioGroupItem
//                         value="paypal"
//                         id="paypal"
//                         className="mt-1 sm:mt-2"
//                       />
//                     </div>

//                     {/* Debit/Credit Card */}
//                     <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
//                       <img
//                         src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CreditCard-FeshH2qIe5tLE2CuWZEnJfnkU4FIs7.png"
//                         alt="Credit Card"
//                         className="size-10 sm:size-12"
//                       />
//                       <Label
//                         htmlFor="card"
//                         className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
//                       >
//                         Debit/Credit Card
//                       </Label>
//                       <RadioGroupItem
//                         value="card"
//                         id="card"
//                         className="mt-1 border-[#E87A3F] text-[#E87A3F] sm:mt-2"
//                       />
//                     </div>
//                   </RadioGroup>
//                 </div>

//                 {/* Card Details - Only show for card payment */}
//                 {paymentMethod === "card" && (
//                   <div className="mt-6 space-y-4">
//                     <div>
//                       <Label
//                         htmlFor="cardName"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Name on Card
//                       </Label>
//                       <Input
//                         id="cardName"
//                         placeholder="John Doe"
//                         className="mt-1"
//                       />
//                     </div>
//                     <div>
//                       <Label
//                         htmlFor="cardNumber"
//                         className="text-sm font-medium text-gray-700"
//                       >
//                         Card Number
//                       </Label>
//                       <Input
//                         id="cardNumber"
//                         placeholder="1234 5678 9012 3456"
//                         className="mt-1"
//                       />
//                     </div>
//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                       <div>
//                         <Label
//                           htmlFor="expireDate"
//                           className="text-sm font-medium text-gray-700"
//                         >
//                           Expire Date
//                         </Label>
//                         <Input
//                           id="expireDate"
//                           placeholder="MM/YY"
//                           className="mt-1"
//                         />
//                       </div>
//                       <div>
//                         <Label
//                           htmlFor="cvc"
//                           className="text-sm font-medium text-gray-700"
//                         >
//                           CVC
//                         </Label>
//                         <Input id="cvc" placeholder="123" className="mt-1" />
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Place Order Button */}
//               <Button
//                 type="submit"
//                 disabled={
//                   isProcessing ||
//                   isCartLoading ||
//                   !cart?.items ||
//                   cart.items.length === 0
//                 }
//                 className="mx-auto block h-[56px] w-full rounded-[80px] bg-[#E87A3F] text-lg font-medium text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50 sm:w-[480px]"
//               >
//                 {isProcessing ? (
//                   <>
//                     <Loader2 className="mr-2 size-5 animate-spin" />
//                     Processing...
//                   </>
//                 ) : (
//                   "Place Order"
//                 )}
//               </Button>
//             </div>

//             {/* Order Summary */}
//             <div className="lg:col-span-1">
//               <div className="rounded-lg bg-white p-6">
//                 <h2 className="mb-6 text-xl font-semibold">Order summary</h2>

//                 {/* Loading State */}
//                 {isCartLoading && (
//                   <div className="flex h-32 items-center justify-center">
//                     <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
//                   </div>
//                 )}

//                 {/* Order Items */}
//                 {!isCartLoading && cart?.items && cart.items.length > 0 && (
//                   <>
//                     <div className="mb-6 space-y-4">
//                       {cart.items.map((item) => (
//                         <div
//                           key={item.id}
//                           className="flex items-center space-x-3"
//                         >
//                           <div className="relative">
//                             <div className="relative size-16 rounded-lg bg-gray-100">
//                               <Image
//                                 src="/premium-pink-leather-bag.png"
//                                 alt="Product"
//                                 fill
//                                 className="rounded-lg object-cover"
//                               />
//                             </div>
//                             <div className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-black text-xs text-white">
//                               {item.quantity}
//                             </div>
//                           </div>
//                           <div className="flex-1">
//                             <h4 className="text-sm font-medium">
//                               Product #{item.productId.slice(0, 8)}
//                             </h4>
//                             <p className="text-sm text-[#E87A3F]">
//                               ${(item.priceCents / 100).toFixed(2)}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Summary */}
//                     <div className="space-y-3 border-t border-gray-200 pt-4">
//                       <div className="flex justify-between text-sm">
//                         <span>Subtotal</span>
//                         <span className="font-medium">
//                           ${(subtotal / 100).toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between text-sm">
//                         <span>Shipping</span>
//                         <span>Free</span>
//                       </div>
//                       <div className="flex justify-between border-t border-gray-200 pt-3 text-xl font-semibold">
//                         <span>Total</span>
//                         <span>${(subtotal / 100).toFixed(2)}</span>
//                       </div>
//                     </div>
//                   </>
//                 )}

//                 {/* Empty Cart */}
//                 {!isCartLoading &&
//                   (!cart?.items || cart.items.length === 0) && (
//                     <p className="text-center text-gray-500">
//                       Your cart is empty
//                     </p>
//                   )}
//               </div>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { Minus, Plus, X, Loader2, AlertCircle } from "lucide-react";

// Hooks from both implementations
import { useCart as useCartContext } from "../../context/CartContext"; // Code 1 context cart
import { useCart as useCartBackend } from "@/src/hooks/useCart"; // Code 2 backend cart
import { useCheckout } from "@/src/hooks/useOrders";
import { usePayments } from "@/src/hooks/usePayments";
import type { AddressDto } from "@/src/types/api";

/* ===========================
   US States/Cities (Code 1)
=========================== */
const statesAndCities: Record<string, string[]> = {
  Alabama: ["Birmingham", "Montgomery", "Mobile"],
  Alaska: ["Anchorage", "Fairbanks", "Juneau"],
  Arizona: ["Phoenix", "Tucson", "Mesa"],
  Arkansas: ["Little Rock", "Fort Smith", "Fayetteville"],
  California: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
  Colorado: ["Denver", "Colorado Springs", "Boulder"],
  Connecticut: ["Hartford", "New Haven", "Stamford"],
  Delaware: ["Wilmington", "Dover", "Newark"],
  Florida: ["Miami", "Orlando", "Tampa"],
  Georgia: ["Atlanta", "Savannah", "Augusta"],
  Hawaii: ["Honolulu", "Hilo", "Kailua"],
  Idaho: ["Boise", "Idaho Falls", "Twin Falls"],
  Illinois: ["Chicago", "Springfield", "Peoria"],
  Indiana: ["Indianapolis", "Fort Wayne", "Evansville"],
  Iowa: ["Des Moines", "Cedar Rapids", "Davenport"],
  Kansas: ["Wichita", "Topeka", "Kansas City"],
  Kentucky: ["Louisville", "Lexington", "Bowling Green"],
  Louisiana: ["New Orleans", "Baton Rouge", "Shreveport"],
  Maine: ["Portland", "Bangor", "Augusta"],
  Maryland: ["Baltimore", "Annapolis", "Rockville"],
  Massachusetts: ["Boston", "Cambridge", "Springfield"],
  Michigan: ["Detroit", "Grand Rapids", "Ann Arbor"],
  Minnesota: ["Minneapolis", "Saint Paul", "Rochester"],
  Mississippi: ["Jackson", "Gulfport", "Biloxi"],
  Missouri: ["Kansas City", "St. Louis", "Springfield"],
  Montana: ["Billings", "Bozeman", "Missoula"],
  Nebraska: ["Omaha", "Lincoln", "Bellevue"],
  Nevada: ["Las Vegas", "Reno", "Henderson"],
  "New Hampshire": ["Manchester", "Nashua", "Concord"],
  "New Jersey": ["Newark", "Jersey City", "Paterson"],
  "New Mexico": ["Albuquerque", "Santa Fe", "Las Cruces"],
  "New York": ["New York City", "Buffalo", "Rochester"],
  "North Carolina": ["Charlotte", "Raleigh", "Greensboro"],
  "North Dakota": ["Fargo", "Bismarck", "Grand Forks"],
  Ohio: ["Columbus", "Cleveland", "Cincinnati"],
  Oklahoma: ["Oklahoma City", "Tulsa", "Norman"],
  Oregon: ["Portland", "Salem", "Eugene"],
  Pennsylvania: ["Philadelphia", "Pittsburgh", "Allentown"],
  "Rhode Island": ["Providence", "Warwick", "Cranston"],
  "South Carolina": ["Charleston", "Columbia", "Greenville"],
  "South Dakota": ["Sioux Falls", "Rapid City", "Aberdeen"],
  Tennessee: ["Nashville", "Memphis", "Knoxville"],
  Texas: ["Houston", "Dallas", "Austin"],
  Utah: ["Salt Lake City", "Provo", "Ogden"],
  Vermont: ["Burlington", "Rutland", "Montpelier"],
  Virginia: ["Richmond", "Virginia Beach", "Norfolk"],
  Washington: ["Seattle", "Spokane", "Tacoma"],
  "West Virginia": ["Charleston", "Morgantown", "Huntington"],
  Wisconsin: ["Milwaukee", "Madison", "Green Bay"],
  Wyoming: ["Cheyenne", "Casper", "Laramie"],
  "District of Columbia": ["Washington D.C."],
  "American Samoa": ["Pago Pago"],
  Guam: ["Hagåtña"],
  "Northern Mariana Islands": ["Saipan"],
  "Puerto Rico": ["San Juan", "Ponce"],
  "United States Minor Outlying Islands": ["Wake Island"],
  "Virgin Islands, U.S.": ["Charlotte Amalie"],
};

interface CheckoutPageProps {
  onNext: () => void;
  onOrderComplete?: (orderId: string) => void;
}

/* ============================================================================
   Local Checkout Section (Code 1) — preserved logic/UI, used as fallback mode
============================================================================ */
function LocalCheckoutSection({ onNext }: { onNext: () => void }) {
  const { increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCartContext(); // (not strictly used here, preserved for completeness)

  const [formData, setFormData] = useState({
    firstName: "",
    company: "",
    address: "",
    country: "United States",
    state: "",
    city: "",
    zip: "",
    email: "",
    phone: "",
    cardName: "",
    cardNumber: "",
    expireDate: "",
    cvc: "",
    paymentMethod: "Apple Pay", // default Apple Pay
    notes: "",
  });

  const [isFormValid, setIsFormValid] = useState(false);

  const handleChange = (field: string, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    validateForm(updated);
  };

  const validateForm = (data: typeof formData) => {
    const required = [
      "firstName",
      "address",
      "country",
      "state",
      "city",
      "zip",
      "email",
      "phone",
      "cardName",
      "cardNumber",
      "expireDate",
      "cvc",
      "paymentMethod",
    ];
    const allFilled = required.every((key) => data[key as keyof typeof data]);
    setIsFormValid(allFilled);
  };

  const selectedCities = statesAndCities[formData.state] || [];

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "A timeless striped design meets...",
      price: 39.99,
      image: "/premium-pink-leather-bag.png",
      quantity: 1,
    },
    {
      id: 2,
      name: "Elegant Black Handbag",
      price: 59.99,
      image: "/premium-pink-leather-bag.png",
      quantity: 2,
    },
    {
      id: 3,
      name: "Classic Tote Bag",
      price: 49.99,
      image: "/premium-pink-leather-bag.png",
      quantity: 1,
    },
  ]);

  const handleIncrease = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, 10) }
          : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
    );
  };

  const handleDelete = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = 25.0; // example discount
  const total = Math.max(subtotal - discount, 0);

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* LEFT FORM */}
        <div className="space-y-8 lg:col-span-2">
          {/* Billing Info */}
          <div className="rounded-lg bg-white p-6">
            <h2 className="mb-6 text-xl font-semibold">Billing Information</h2>

            <div className="space-y-4">
              {/* Name */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Label>
                    User Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <Label>Company Name (Optional)</Label>
                  <Input
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    placeholder="Company"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <Label>
                  Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                />
              </div>

              {/* Country / State / City / Zip */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                {/* Country */}
                <div>
                  <Label>
                    Country <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.country}
                    onValueChange={(val) => handleChange("country", val)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United States">
                        United States
                      </SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="United Kingdom">
                        United Kingdom
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* State */}
                <div>
                  <Label>
                    Region/State <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    key="state-select"
                    value={formData.state}
                    onValueChange={(val) => {
                      // batch updates
                      const next = { ...formData, state: val, city: "" };
                      setFormData(next);
                      validateForm(next);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state..." />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      {Object.keys(statesAndCities).map((st) => (
                        <SelectItem key={st} value={st}>
                          {st}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* City */}
                <div>
                  <Label>
                    City <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.city}
                    onValueChange={(val) => handleChange("city", val)}
                    disabled={!formData.state}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select city..." />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCities.map((ct) => (
                        <SelectItem key={ct} value={ct}>
                          {ct}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Zip */}
                <div>
                  <Label>
                    Zip Code <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    value={formData.zip}
                    onChange={(e) => handleChange("zip", e.target.value)}
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <Label>
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </div>
                <div>
                  <Label>
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Option (Code 1) */}
          <div className="rounded-lg bg-white p-6">
            <h2 className="mb-6 text-xl font-semibold">Payment Option</h2>

            <RadioGroup
              value={formData.paymentMethod}
              onValueChange={(val) => handleChange("paymentMethod", val)}
              className="flex flex-wrap justify-between gap-4"
            >
              {[
                { name: "MasterCard", icon: "/icons/mastercard-icon.png" },
                { name: "Apple Pay", icon: "/icons/apple-pay-icon.png" },
                { name: "Crypto Wallet", icon: "/icons/bitcoin-final.png" },
                { name: "PayPal", icon: "/icons/paypal-final.png" },
              ].map((method) => (
                <div
                  key={method.name}
                  onClick={() => handleChange("paymentMethod", method.name)}
                  className={`flex w-[150px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 p-4 transition ${
                    formData.paymentMethod === method.name
                      ? "border-[#E87A3F] bg-[#FEF3EC]"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={method.icon}
                    alt={method.name}
                    width={40}
                    height={40}
                    className="mb-2"
                  />
                  <Label className="text-sm font-medium">{method.name}</Label>
                  <RadioGroupItem value={method.name} id={method.name} />
                </div>
              ))}
            </RadioGroup>

            {/* Card Details */}
            <div className="mt-6 space-y-4">
              <div>
                <Label>
                  Name on Card <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={formData.cardName}
                  onChange={(e) => handleChange("cardName", e.target.value)}
                />
              </div>
              <div>
                <Label>
                  Card Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={formData.cardNumber}
                  onChange={(e) => handleChange("cardNumber", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label>
                    Expire Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    placeholder="MM/YY"
                    value={formData.expireDate}
                    onChange={(e) => handleChange("expireDate", e.target.value)}
                  />
                </div>
                <div>
                  <Label>
                    CVC <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    value={formData.cvc}
                    onChange={(e) => handleChange("cvc", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-semibold">
              Additional Information
            </h2>
            <Label>Order Notes (Optional)</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Notes about your order..."
              className="min-h-[100px]"
            />
          </div>

          {/* Place Order */}
          <Button
            onClick={onNext}
            disabled={!isFormValid}
            className={`mx-auto block h-[56px] w-full rounded-[80px] text-lg font-medium text-white sm:w-[480px] ${
              isFormValid
                ? "bg-[#E87A3F] hover:bg-[#d96d34]"
                : "cursor-not-allowed bg-gray-300"
            }`}
          >
            Place Order
          </Button>
        </div>

        {/* Order Summary (Code 1) */}
        <div className="lg:col-span-1">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-semibold">Order summary</h2>

            {/* Order Items */}
            <div className="mb-6 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-center text-sm text-gray-500">
                  Your cart is empty.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between space-x-3"
                  >
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-16 rounded-lg object-cover"
                      />
                      <div className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-black text-xs text-white">
                        {item.quantity}
                      </div>
                    </div>

                    <div className="flex-1">
                      <h4 className="text-sm font-medium">{item.name}</h4>
                      <p className="text-sm text-[#E87A3F]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-6 bg-transparent"
                        onClick={() => handleDecrease(item.id)}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-4 text-center text-sm">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-6 bg-transparent"
                        onClick={() => handleIncrease(item.id)}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>

                    {/* Delete */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-6"
                      onClick={() => handleDelete(item.id)}
                    >
                      <X className="size-3" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            {/* Coupon */}
            <div className="mb-6 flex flex-col space-y-2 sm:flex-row sm:space-x-2 sm:space-y-0">
              <Input
                placeholder="Enter coupon"
                className="h-[52px] w-full sm:w-[258px]"
              />
              <Button className="h-[52px] w-full rounded-lg bg-[#E87A3F] text-white hover:bg-[#d96d34] sm:w-[95px]">
                Apply
              </Button>
            </div>

            {/* Discount */}
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="flex items-center">
                <span className="mr-2 size-4 rounded-full bg-[#008080]"></span>
                JenkateMW
              </span>
              <span className="text-[#E87A3F]">- ${discount.toFixed(2)}</span>
            </div>

            {/* Summary */}
            <div className="mb-6 space-y-3">
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-3 text-xl font-semibold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================================================================================
   Backend Checkout Section (Code 2) — preserved logic/UI, used when cart has items
================================================================================== */
function BackendCheckoutSection({
  onNext,
  onOrderComplete,
}: {
  onNext: () => void;
  onOrderComplete?: (orderId: string) => void;
}) {
  const { checkout } = useCheckout();
  const { cart, isLoading: isCartLoading, getTotalPrice } = useCartBackend();
  const { stripeCheckout, paypalCheckout, cryptoCheckout } = usePayments();

  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("card");

  // Shipping address form state
  const [shippingAddress, setShippingAddress] = useState<AddressDto>({
    firstName: "",
    lastName: "",
    company: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const handleInputChange = (field: keyof AddressDto, value: string) => {
    setShippingAddress((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const required: (keyof AddressDto)[] = [
      "firstName",
      "lastName",
      "street",
      "city",
      "state",
      "zipCode",
      "country",
    ];
    for (const field of required) {
      if (!shippingAddress[field]) {
        setCheckoutError(
          `Please fill in the ${field
            .replace(/([A-Z])/g, " $1")
            .toLowerCase()} field`
        );
        return false;
      }
    }
    return true;
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Check if cart has items
    if (!cart?.items || cart.items.length === 0) {
      setCheckoutError("Your cart is empty");
      return;
    }

    setIsProcessing(true);

    try {
      // Step 1: Create the order
      const order = await checkout({ shippingAddr: shippingAddress });

      if (!order) {
        throw new Error("Failed to create order");
      }

      // Call onOrderComplete if provided
      if (onOrderComplete) {
        onOrderComplete(order.id);
      }

      // Step 2: Initiate payment based on selected method
      try {
        switch (paymentMethod) {
          case "card":
            await stripeCheckout(order.id); // Stripe redirect
            break;
          case "paypal":
            await paypalCheckout(order.id); // PayPal redirect
            break;
          case "crypto":
            await cryptoCheckout(order.id); // Crypto redirect
            break;
          case "cash":
            // COD — go straight to success
            window.location.href = `/cart/success?orderId=${order.id}`;
            break;
          default:
            throw new Error("Invalid payment method selected");
        }
      } catch (paymentErr) {
        console.error("Payment initiation failed:", paymentErr);
        setCheckoutError(
          "Order created but payment failed. You can try paying from your orders page."
        );
        setTimeout(() => {
          window.location.href = `/cart/success?orderId=${order.id}&paymentFailed=true`;
        }, 3000);
      }
    } catch (err) {
      console.error("Checkout failed:", err);
      setCheckoutError(
        err instanceof Error
          ? err.message
          : "Failed to process checkout. Please try again."
      );
      setIsProcessing(false);
    }
    // Note: We don't set isProcessing to false here because we're redirecting
  };

  const subtotal = getTotalPrice();

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Error Alert */}
      {checkoutError && (
        <div className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-800">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-sm">{checkoutError}</p>
          <button
            onClick={() => setCheckoutError(null)}
            className="ml-auto text-red-600 hover:text-red-800"
          >
            <X className="size-5" />
          </button>
        </div>
      )}

      <form onSubmit={handleCheckout}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="space-y-8 lg:col-span-2">
            {/* Shipping Information */}
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-semibold">
                Shipping Information
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <Label
                      htmlFor="firstName"
                      className="text-sm font-medium text-gray-700"
                    >
                      First Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="First name"
                      className="mt-1"
                      value={shippingAddress.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="lastName"
                      className="text-sm font-medium text-gray-700"
                    >
                      Last Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Last name"
                      className="mt-1"
                      value={shippingAddress.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="company"
                    className="text-sm font-medium text-gray-700"
                  >
                    Company Name (Optional)
                  </Label>
                  <Input
                    id="company"
                    placeholder="Company name"
                    className="mt-1"
                    value={shippingAddress.company}
                    onChange={(e) =>
                      handleInputChange("company", e.target.value)
                    }
                  />
                </div>

                <div>
                  <Label
                    htmlFor="street"
                    className="text-sm font-medium text-gray-700"
                  >
                    Street Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="street"
                    placeholder="123 Main St"
                    className="mt-1"
                    value={shippingAddress.street}
                    onChange={(e) =>
                      handleInputChange("street", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div>
                    <Label
                      htmlFor="country"
                      className="text-sm font-medium text-gray-700"
                    >
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="country"
                      placeholder="USA"
                      className="mt-1"
                      value={shippingAddress.country}
                      onChange={(e) =>
                        handleInputChange("country", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="state"
                      className="text-sm font-medium text-gray-700"
                    >
                      State <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="state"
                      placeholder="CA"
                      className="mt-1"
                      value={shippingAddress.state}
                      onChange={(e) =>
                        handleInputChange("state", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="city"
                      className="text-sm font-medium text-gray-700"
                    >
                      City <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="city"
                      placeholder="San Francisco"
                      className="mt-1"
                      value={shippingAddress.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="zipCode"
                      className="text-sm font-medium text-gray-700"
                    >
                      Zip Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="zipCode"
                      placeholder="94102"
                      className="mt-1"
                      value={shippingAddress.zipCode}
                      onChange={(e) =>
                        handleInputChange("zipCode", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+1 (555) 123-4567"
                    className="mt-1"
                    value={shippingAddress.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Payment Option (Code 2) */}
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-semibold">Payment Option</h2>

              <div className="mx-auto flex w-full items-center justify-center rounded-lg border border-gray-200 p-6 lg:h-[144px] lg:w-[738px]">
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                  className="flex w-full items-stretch justify-center gap-4 sm:gap-6"
                >
                  {/* Cash on Delivery */}
                  <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CurrencyDollar-FtQFHmEaQtePHH4dsKV2gizcN4b9YO.png"
                      alt="Cash on Delivery"
                      className="size-10 sm:size-12"
                    />
                    <Label
                      htmlFor="cash"
                      className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
                    >
                      Cash on Delivery
                    </Label>
                    <RadioGroupItem
                      value="cash"
                      id="cash"
                      className="mt-1 sm:mt-2"
                    />
                  </div>

                  {/* PayPal */}
                  <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image%209-byroNcit4cQwRgjUe2O58o49qkeAhx.png"
                      alt="PayPal"
                      className="size-10 sm:size-12"
                    />
                    <Label
                      htmlFor="paypal"
                      className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
                    >
                      Paypal
                    </Label>
                    <RadioGroupItem
                      value="paypal"
                      id="paypal"
                      className="mt-1 sm:mt-2"
                    />
                  </div>

                  {/* Debit/Credit Card */}
                  <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center sm:gap-3">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CreditCard-FeshH2qIe5tLE2CuWZEnJfnkU4FIs7.png"
                      alt="Credit Card"
                      className="size-10 sm:size-12"
                    />
                    <Label
                      htmlFor="card"
                      className="cursor-pointer text-xs font-medium leading-tight sm:text-sm"
                    >
                      Debit/Credit Card
                    </Label>
                    <RadioGroupItem
                      value="card"
                      id="card"
                      className="mt-1 border-[#E87A3F] text-[#E87A3F] sm:mt-2"
                    />
                  </div>
                </RadioGroup>
              </div>

              {/* Card Details - Only show for card payment */}
              {paymentMethod === "card" && (
                <div className="mt-6 space-y-4">
                  <div>
                    <Label
                      htmlFor="cardName"
                      className="text-sm font-medium text-gray-700"
                    >
                      Name on Card
                    </Label>
                    <Input
                      id="cardName"
                      placeholder="John Doe"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="cardNumber"
                      className="text-sm font-medium text-gray-700"
                    >
                      Card Number
                    </Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <Label
                        htmlFor="expireDate"
                        className="text-sm font-medium text-gray-700"
                      >
                        Expire Date
                      </Label>
                      <Input
                        id="expireDate"
                        placeholder="MM/YY"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="cvc"
                        className="text-sm font-medium text-gray-700"
                      >
                        CVC
                      </Label>
                      <Input id="cvc" placeholder="123" className="mt-1" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Place Order Button */}
            <Button
              type="submit"
              disabled={
                isProcessing ||
                isCartLoading ||
                !cart?.items ||
                cart.items.length === 0
              }
              className="mx-auto block h-[56px] w-full rounded-[80px] bg-[#E87A3F] text-lg font-medium text-white hover:bg-[#d96d34] disabled:cursor-not-allowed disabled:opacity-50 sm:w-[480px]"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 size-5 animate-spin" />
                  Processing...
                </>
              ) : (
                "Place Order"
              )}
            </Button>
          </div>

          {/* Order Summary (Code 2) */}
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white p-6">
              <h2 className="mb-6 text-xl font-semibold">Order summary</h2>

              {/* Loading State */}
              {isCartLoading && (
                <div className="flex h-32 items-center justify-center">
                  <Loader2 className="size-8 animate-spin text-[#E87A3F]" />
                </div>
              )}

              {/* Order Items */}
              {!isCartLoading && cart?.items && cart.items.length > 0 && (
                <>
                  <div className="mb-6 space-y-4">
                    {cart.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center space-x-3"
                      >
                        <div className="relative">
                          <div className="relative size-16 rounded-lg bg-gray-100">
                            <Image
                              src="/premium-pink-leather-bag.png"
                              alt="Product"
                              fill
                              className="rounded-lg object-cover"
                            />
                          </div>
                          <div className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-black text-xs text-white">
                            {item.quantity}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium">
                            Product #{item.productId.slice(0, 8)}
                          </h4>
                          <p className="text-sm text-[#E87A3F]">
                            ${(item.priceCents / 100).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="space-y-3 border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span className="font-medium">
                        ${(getTotalPrice() / 100).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-3 text-xl font-semibold">
                      <span>Total</span>
                      <span>${(getTotalPrice() / 100).toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}

              {/* Empty Cart */}
              {!isCartLoading && (!cart?.items || cart.items.length === 0) && (
                <p className="text-center text-gray-500">Your cart is empty</p>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ============================================================
   Default export — Smart switch between the two implementations
============================================================ */
export default function CheckoutPage(props: CheckoutPageProps) {
  // use backend cart to decide which UI to render
  const { cart, isLoading: isCartLoading } = useCartBackend();
  const hasBackendCart =
    !isCartLoading && !!cart?.items && cart.items.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Checkout Header (shared) */}
      <div className="bg-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-8 text-center text-4xl font-bold">Check Out</h1>
        </div>
      </div>

      {/* Content — choose implementation */}
      {hasBackendCart ? (
        <BackendCheckoutSection
          onNext={props.onNext}
          onOrderComplete={props.onOrderComplete}
        />
      ) : (
        <LocalCheckoutSection onNext={props.onNext} />
      )}
    </div>
  );
}
