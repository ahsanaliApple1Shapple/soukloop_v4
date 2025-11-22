import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="flex w-full justify-center bg-[#FEF3EC]">
      <div className="flex w-full max-w-[1440px] flex-col">
        <div className="flex flex-row items-center md:flex-row">
          {/* Text Section */}
          <div className="w-full pl-3 py-2 text-left sm:px-6 md:w-1/2 md:py-6 lg:px-12">
            <h1
              className="text-lg font-semibold italic leading-snug text-gray-800 sm:text-2xl lg:text-5xl"
              style={{ fontFamily: "Geomanist, sans-serif" }}
            >
              Get Up to{" "}
              <span className="font-black text-[#008080]">20% OFF</span> on
              <br />
              <span className="italic">First Order</span>
            </h1>
            <p className="mx-auto font-medium mt-1 max-w-md text-sm text-gray-600 sm:text-lg md:mx-0">
              Your first order just got better—save up to 20% today.
            </p>
            <Link href="/products">
              <Button className="mt-2 rounded-full bg-[#E87A3F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d96d34] sm:mt-8 sm:px-10 sm:py-6 sm:text-base">
                View Products
              </Button>
            </Link>
          </div>

          {/* Image Section */}
          <div className="relative h-[157.5px] w-full sm:h-[320px] md:h-[332px] md:w-1/2 lg:h-[332px]">
            <Image
              src="/hero-women.png"
              alt="Group of five smiling women in pink and red outfits"
              fill
              className="object-contain object-bottom scale-[1.15] sm: scale-[1]"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
