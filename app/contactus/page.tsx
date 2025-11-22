import EcommerceHeader from "@/components/ecommerce-header";
import FooterSection from "@/components/footer-section";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <EcommerceHeader />

      {/* Main Contact Section */}
      <main className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Left Side - Contact Form */}
          <div className="w-full max-w-md">
            <h1 className="mb-6 text-4xl font-bold text-gray-900">
              Contact us
            </h1>
            <p className="mb-8 leading-relaxed text-gray-600">
              Whether it's about your order, a product, or selling on Soukloop —
              we're just a message away.
            </p>

            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter Your Name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter Your Email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-900"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Type your message..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F]"
                  required
                />
              </div>

              <div className="flex items-start space-x-2 text-sm text-gray-600">
                <input type="checkbox" id="terms" className="mt-1" />
                <label htmlFor="terms">
                  I accept the{" "}
                  <a href="#" className="text-[#E87A3F] hover:underline">
                    Terms of Use
                  </a>{" "}
                  &{" "}
                  <a href="#" className="text-[#E87A3F] hover:underline">
                    Privacy Policy
                  </a>
                </label>
              </div>

              <Button className="h-14 sm:h-12 sm:text-[18px] w-full rounded-full bg-[#E87A3F] font-medium text-white hover:bg-[#d96d34] sm:w-[200px]">
                Submit
              </Button>
            </form>
          </div>

          {/* Right Side - Customer Service Image + Cards */}
          <div className="relative w-full">
            {/* Image */}
            <div className="relative h-[220px] w-full overflow-hidden rounded-2xl sm:h-[388.5px] sm:w-[616px]">
              <img
                src="/images/customer-service.png"
                alt="Customer service representative with headset"
                className="relative z-10 size-full object-cover"
              />
            </div>

            {/* Contact blocks */}
            <div className="mt-8 w-full rounded-2xl bg-gray-50 p-6 sm:w-[616px]">
              <div className="space-y-4">
                <div className="flex h-auto w-full items-center space-x-4 rounded-lg bg-white p-4 shadow-sm sm:h-[104.17px] sm:w-[568px]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E87A3F]">
                    <Phone className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Phone</h3>
                    <p className="text-sm text-gray-600 underline">
                      123 Sample St, Sydney NSW 2000 AU
                    </p>
                  </div>
                </div>

                <div className="flex h-auto w-full items-center space-x-4 rounded-lg bg-white p-4 shadow-sm sm:h-[104.17px] sm:w-[568px]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E87A3F]">
                    <MessageCircle className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      Live Chat
                    </h3>
                    <p className="text-sm text-gray-600 underline">
                      +1 (555) 000-0000
                    </p>
                  </div>
                </div>

                <div className="flex h-auto w-full items-center space-x-4 rounded-lg bg-white p-4 shadow-sm sm:h-[104.17px] sm:w-[568px]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#E87A3F]">
                    <Mail className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Email</h3>
                    <p className="text-sm text-gray-600 underline">
                      email@example.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="flex justify-center py-16">
          <div className="h-auto w-full rounded-xl border border-gray-100 bg-white px-6 py-8 shadow-md sm:px-8 lg:h-[150px] lg:w-[1248px]">
            <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center space-x-4">
                <div className="flex size-16 items-center justify-center">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/box-9itWrNFyNKZhRnrEFDqjoKRePUqwyS.png"
                    alt="Discount box icon"
                    className="size-8"
                  />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">Discount</h3>
                  <p className="text-sm text-gray-600">Every week new sales</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex size-16 items-center justify-center">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Group%2051-1GioPHjg9haWY83FnsLayexoPucswv.png"
                    alt="Free delivery truck icon"
                    className="size-8"
                  />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">
                    Free Delivery
                  </h3>
                  <p className="text-sm text-gray-600">
                    100% Free for $100 or above order
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex size-16 items-center justify-center">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/24-hours-Zn0qgWUc2uThsT7x2Dg4fEBwMjksGB.png"
                    alt="24 hours support icon"
                    className="size-8"
                  />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">
                    Great Support 24/7
                  </h3>
                  <p className="text-sm text-gray-600">
                    We care your experiences
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex size-16 items-center justify-center">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shield-Sv0OrLS2ZJeW18VJb3kgT79jEykFEp.png"
                    alt="Secure payment shield icon"
                    className="size-8"
                  />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-gray-900">
                    Secure Payment
                  </h3>
                  <p className="text-sm text-gray-600">
                    100% Secure Payment Method
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
