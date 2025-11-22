import EcommerceHeader from "@/components/ecommerce-header";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";

export default function PointsSystemPage() {
  return (
    <div className="min-h-screen bg-white">
      <EcommerceHeader />

      {/* Main Content */}
      <main className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* How to Use Points Section */}
          <div className="mb-16 text-center">
            <h1 className="mb-6 text-3xl font-bold text-gray-900">
              How to Use Points
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600">
              At checkout, simply enter the number of coins you want to redeem.
              The discount will be applied instantly to your order total.
            </p>
          </div>

          {/* Discount Tiers */}
          <div className="mx-auto mb-20 max-w-[1248px]">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap sm:gap-6">
              {/* $10 OFF */}
              <div
                className="
        flex h-[140px] w-full max-w-[400px] flex-1 flex-col justify-center rounded-lg
        border border-gray-100 bg-white
        p-6 text-center shadow-sm sm:h-[161px]
        sm:p-8
      "
              >
                <div className="mx-auto mb-3 flex items-center justify-center">
                  <img src="/coin-icon.png" alt="Coin" className="size-8" />
                </div>
                <h3 className="mb-1 text-[15px] font-bold text-gray-900 sm:text-2xl">
                  $10 OFF
                </h3>
                <p className="text-[10px] text-gray-600 sm:text-base">
                  100 Points
                </p>
              </div>

              {/* $20 OFF */}
              <div
                className="
        flex h-[140px] w-full max-w-[400px] flex-1 flex-col justify-center rounded-lg
        border border-gray-100 bg-white
        p-6 text-center shadow-sm sm:h-[161px]
        sm:p-8
      "
              >
                <div className="mx-auto mb-3 flex items-center justify-center">
                  <img src="/coin-icon.png" alt="Coin" className="size-8" />
                </div>
                <h3 className="mb-1 text-[15px] font-bold text-gray-900 sm:text-2xl">
                  $20 OFF
                </h3>
                <p className="text-[10px] text-gray-600 sm:text-base">
                  200 Points
                </p>
              </div>

              {/* $30 OFF */}
              <div
                className="
        flex h-[140px] w-full max-w-[400px] flex-1 flex-col justify-center rounded-lg
        border border-gray-100 bg-white
        p-6 text-center shadow-sm sm:h-[161px]
        sm:p-8
      "
              >
                <div className="mx-auto mb-3 flex items-center justify-center">
                  <img src="/coin-icon.png" alt="Coin" className="size-8" />
                </div>
                <h3 className="mb-1 text-[15px] font-bold text-gray-900 sm:text-2xl">
                  $30 OFF
                </h3>
                <p className="text-[10px] text-gray-600 sm:text-base">
                  300 Points
                </p>
              </div>
            </div>
          </div>

          {/* Earn Points Section */}
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-3xl font-bold text-gray-900">
              Earn Points
            </h2>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600">
              Get rewarded every time you shop! Earn points on every purchase,
              product review, or referral — the more you engage, the more you
              save.
            </p>
          </div>

          {/* Earning Methods Grid */}
          <div className="mx-auto mb-16 max-w-[1248px]">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {/* Create an Account */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Create an Account
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  Earn 50 Points
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-gray-400 text-xs text-white hover:bg-gray-500 sm:h-10 sm:text-sm">
                  Collected
                </Button>
              </div>

              {/* Make a Purchase */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Make a Purchase
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  $1 = 1 Point
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-yellow-400 text-xs font-medium text-gray-900 hover:bg-yellow-500 sm:h-10 sm:text-sm">
                  Shop Now
                </Button>
              </div>

              {/* Follow Us on Instagram */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Follow Us on Instagram
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  Earn 50 Points
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-yellow-400 text-xs font-medium text-gray-900 hover:bg-yellow-500 sm:h-10 sm:text-sm">
                  Follow Now
                </Button>
              </div>

              {/* Make 4 Purchase */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Make 4 Purchase
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  Earn 100 Points
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-yellow-400 text-xs font-medium text-gray-900 hover:bg-yellow-500 sm:h-10 sm:text-sm">
                  Shop Now
                </Button>
              </div>

              {/* Leave a Review */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Leave a Review
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  Earn 25 Points
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-yellow-400 text-xs font-medium text-gray-900 hover:bg-yellow-500 sm:h-10 sm:text-sm">
                  Shop Now
                </Button>
              </div>

              {/* Follow Us on Facebook */}
              <div className="flex h-[140px] w-full flex-col justify-center rounded-lg border border-gray-200 p-6 text-center sm:h-[240px]">
                <h3 className="mb-2 text-sm font-semibold text-gray-900 sm:text-xl">
                  Follow Us on Facebook
                </h3>
                <p className="mb-6 text-[10px] text-gray-600 sm:text-base">
                  Earn 50 Points
                </p>
                <Button className="mx-auto h-7 w-full max-w-[141px] rounded-[20px] bg-yellow-400 text-xs font-medium text-gray-900 hover:bg-yellow-500 sm:h-10 sm:text-sm">
                  Follow Now
                </Button>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 gap-8 rounded-lg border border-gray-100 bg-white p-8 shadow-sm md:grid-cols-4">
            {/* Discount */}
            <div className="flex items-start space-x-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <img src="/box.png" alt="Discount" className="size-6" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">Discount</h4>
                <p className="text-sm text-gray-600">Every week new sales</p>
              </div>
            </div>

            {/* Free Delivery */}
            <div className="flex items-start space-x-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <img
                  src="/delivery-truck.png"
                  alt="Free Delivery"
                  className="size-6"
                />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">
                  Free Delivery
                </h4>
                <p className="text-sm text-gray-600">
                  100% Free for $100 or above order
                </p>
              </div>
            </div>

            {/* Great Support */}
            <div className="flex items-start space-x-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <img
                  src="/24-hours.png"
                  alt="24/7 Support"
                  className="size-6"
                />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">
                  Great Support 24/7
                </h4>
                <p className="text-sm text-gray-600">
                  We care your experiences
                </p>
              </div>
            </div>

            {/* Secure Payment */}
            <div className="flex items-start space-x-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100">
                <img
                  src="/shield.png"
                  alt="Secure Payment"
                  className="size-6"
                />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">
                  Secure Payment
                </h4>
                <p className="text-sm text-gray-600">
                  100% Secure Payment Method
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
