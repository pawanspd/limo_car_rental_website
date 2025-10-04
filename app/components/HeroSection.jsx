"use client";

import React, { useState } from "react";
import CarCard from "./CarCard";

const HeroSection = () => {
  const [showMore, setShowMore] = useState(null);

  const cars = [
    {
      id: 1,
      name: "Cadillac Escalade ESV",
      price: 195,
      seat: 6,
      luggage: 6,
      tags: ["Weddings", "Tours", "Private Schedule Pickups", "Airport Transfers"],
      image: "/Cadillac Escalade ESV.png",
    },
    {
      id: 2,
      name: "Dodge caravan",
      price: 195,
      seat: 6,
      luggage: 4,
      tags: ["Captain Transfers", "Airport Transfers", "Tours", "Taxi", "Shopping"],
      image: "/Dodge caravan.png",
    },
    {
      id: 3,
      name: "Lincoln stretch SUV limousine",
      price: 195,
      seat: 16,
      luggage: 6,
      tags: ["Airport Transfers", "Tours", "Special Events"],
      image: "/lincon.png",
    },
    {
      id: 4,
      name: "Lincoln town car",
      price: 195,
      seat: 10,
      luggage: 5,
      tags: ["Tours", "Airport Transfers", "Private schedule Pickups"],
      image: "/town_car.png",
    },
    {
      id: 5,
      name: "Mercedes s550",
      price: 165,
      seat: 3,
      luggage: 3,
      tags: ["Island tours", "Private shuttle", "Weddings"],
      image: "/merc.png",
    },
  ];

  const toggleDetails = (id) => {
    setShowMore(showMore === id ? null : id);
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-white min-h-[60vh] sm:min-h-[70vh] md:min-h-screen 
                 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #00000000 0%, #0000008F 58%), url('/hero_section.png')",
        }}
      >
        <div className="text-center px-4 sm:px-6 md:px-12 lg:px-20 mb-20 sm:mb-32 md:mb-56">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Our Fleet
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl max-w-xl md:max-w-2xl mx-auto">
            Choose from our exclusive collection of luxury vehicles
          </p>
        </div>
      </section>

      {/* Cards Section */}
      <section className="py-12 sm:py-16 bg-white pb-30">
        <div className="mx-auto px-4 sm:px-6 md:px-12 w-full space-y-8">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              showMore={showMore}
              toggleDetails={toggleDetails}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
