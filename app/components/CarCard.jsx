"use client";

import Image from "next/image";
import React from "react";

const CarCard = ({ car, showMore, toggleDetails }) => {
  return (
    <div className="rounded-xl overflow-hidden transition flex flex-col bg-neutral-100">
      {/* Row with Image + Content */}
      <div className="flex flex-col md:flex-row">
        {/* Car Image */}
        <div className="w-full md:w-[40%] h-48 sm:h-56 md:h-auto flex items-center justify-center bg-transparent">
          <Image
            src={car.image}
            alt={car.name}
            width={400}
            height={200}
            className="object-contain h-full"
          />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 md:p-10 lg:p-12 w-full md:w-[60%] bg-gray-100">
          {/* Title + Price */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h3 className="text-lg sm:text-xl font-semibold">{car.name}</h3>
            <span className="text-base sm:text-lg font-bold text-gray-900">
              ${car.price}
              <span className="text-sm font-normal text-gray-500">
                /Per Hour
              </span>
            </span>
          </div>

          {/* Seats + Luggage */}
          <div className="flex justify-between text-sm text-gray-600 mt-4">
            <div className="flex items-center space-x-2">
              <Image src="/Vector.png" alt="seat" height={24} width={24} />
              <span>
                Seats <br /> {car.seat}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Image src="/luggage.png" alt="luggage" width={24} height={24} />
              <div className="flex flex-col leading-tight">
                <span className="mb-2"> Luggage</span>
                <span className="font-bold">{car.luggage} Bags</span>
              </div>
            </div>
          </div>

          <hr className="mt-6 mb-3 border-t border-gray-300" />

          {/* Tags */}
          <h3 className="text-sm sm:text-base font-medium">Use For</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {car.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 text-xs sm:text-sm bg-slate-200 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Button */}
          <div className="flex justify-between items-center mt-6">
            <button
              onClick={() => toggleDetails(car.id)}
              className="text-yellow-500 text-sm flex items-center hover:underline pointer"
            >
              {showMore === car.id ? "Show Less Features" : "See all details"}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Details Section */}
      {showMore === car.id && (
        <div className="mt-4 bg-white p-4 sm:p-6 md:p-8 rounded-lg mx-4 sm:mx-6 md:mx-10 m-10">
          <h2 className="font-semibold mb-2 text-base sm:text-lg">
            This Fleet Includes
          </h2>
          <ul className="list-disc ml-5 space-y-1 text-gray-700 text-sm sm:text-base">
            <li>Two 15" LCD TVs</li>
            <li>Surround Sound System</li>
            <li>Luxury Leather Seats</li>
            <li>Mini Bar with Glassware</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default CarCard;
