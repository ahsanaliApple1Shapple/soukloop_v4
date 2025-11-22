export default function ShopByPriceSection() {
  const priceRanges = [
    { label: "Under", price: "$10", range: "under-10" },
    { label: "Under", price: "$20", range: "under-20" },
    { label: "Under", price: "$30", range: "under-30" },
  ];

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mx-auto h-[36px] w-[224px] text-3xl font-bold text-gray-900">
            Shop by price
          </h2>
        </div>

        {/* Price Range Cards */}
        <div
          className="
            sm:scrollbar-hide mx-auto flex 
            max-w-fit flex-col 
            gap-6 sm:flex-row 
            sm:items-center sm:justify-center 
            sm:gap-8 
          "
        >
          {priceRanges.map((range, index) => (
            <div
              key={index}
              className="
                group flex h-[150px] w-[80vw] 
                shrink-0 cursor-pointer items-center 
                justify-center rounded-2xl bg-[#f9f9f9] shadow-sm 
                transition-shadow hover:bg-[#e0622c]
                sm:h-[180px] sm:w-[300px] md:w-[350px] lg:w-[400px]
              "
            >
              <div className="text-center">
                <span className="text-3xl font-normal text-gray-700 group-hover:text-[#f9f9f9]">
                  {range.label}{" "}
                </span>
                <span className="text-3xl font-bold text-gray-900 group-hover:text-[#f9f9f9]">
                  {range.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
