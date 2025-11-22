"use client";
import { MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
export default function SearchSection() {
  const states: string[] = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
    "District of Columbia",
    "American Samoa",
    "Guam",
    "Northern Mariana Islands",
    "Puerto Rico",
    "United States Minor Outlying Islands",
    "Virgin Islands, U.S.",
  ];
  const [isOpen, setIsOpen] = useState(false);
  const [selectedState, setSelectedState] = useState("");

  const handleSelectState = (state: string) => {
    setSelectedState(state);
    setIsOpen(false);
  };
  return (
    <div className="bg-[#fdf7f4] py-8">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-stretch gap-4 md:flex-row md:items-center">
          {/* Country Selector */}
          <div
            className="relative flex w-full bg-transparent cursor-pointer items-center rounded-full border border-gray-200 bg-white px-4 py-3 shadow-sm transition-shadow hover:shadow-md md:w-[250px] lg:w-[300px]"
            onClick={() => setIsOpen(!isOpen)}
          >
            <MapPin className="mr-2 size-5 text-gray-500" />
            <span>{selectedState || "Select State"}</span>
            <ChevronDown
              className={`h-4 w-4 ml-auto text-gray-500 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
            {/* Select State Dropdown Menu */}
            {isOpen && (
              <div className="absolute top-full mt-2 w-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto z-50">
                {states.map((state) => (
                  <div
                    key={state}
                    onClick={() => handleSelectState(state)}
                    className={`px-4 py-2 text-sm sm:text-base cursor-pointer hover:bg-gray-100 ${
                      selectedState === state ? "bg-gray-50 font-semibold" : ""
                    }`}
                  >
                    {state}
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Search Input */}
          <div className="w-full flex-1">
            <input
              type="text"
              placeholder="Find cars, fashion, grocery and more..."
              className="w-full h-[50px] rounded-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 shadow-sm placeholder:text-gray-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#E87A3F] sm:px-6 sm:py-4 sm:text-base"
            />
          </div>

          {/* Search Button */}
          <Button className="h-[50px] w-full rounded-full bg-[#E87A3F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#d96d34] hover:shadow-md sm:h-[50px] sm:px-10 sm:py-4 sm:text-base md:w-auto">
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
