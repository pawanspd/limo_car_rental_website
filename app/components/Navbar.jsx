"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import HeroSection from "./HeroSection";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [eventsOpen, setEventsOpen] = useState(false);

    return (
        <>
            <nav className="bg-[#0c0f1a] text-white shadow-md fixed w-full z-50">
                <div className="max-w-7xl mx-auto flex items-center h-20 px-6">
                    {/* Left links (desktop) */}
                    <div className="hidden md:flex space-x-6 text-sm font-medium ml-10">
                        <a href="#">Home</a>
                        <a href="#">Our Fleet</a>


                        {/* Services Dropdown (hover) */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 hover:text-yellow-400 transition">
                                <span>Services</span>
                                <ChevronDown size={18} />
                            </button>
                            <div className="absolute left-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg 
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                  transition-all duration-200 mt-7">
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">Airport Transfers</a>
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">Corporate Travel</a>
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">Weddings</a>
                            </div>
                        </div>

                        {/* Events Dropdown (hover) */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 hover:text-yellow-400 transition">
                                <span>Events & Tours</span>
                                <ChevronDown size={18} />
                            </button>
                            <div className="absolute left-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg 
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                  transition-all duration-200 mt-7">
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">City Tours</a>
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">Wine Tours</a>
                                <a href="#" className="block px-4 py-2 hover:bg-yellow-400 hover:text-black">Special Events</a>
                            </div>
                        </div>


                    </div>

                    {/* Logo */}
                    <div className="ml-10 md:ml-20">
                        <Image src="/navlogo.png" alt="Logo" width={58} height={70} className="h-12" />
                    </div>

                    {/* Right buttons (desktop) */}
                    <div className="hidden md:flex space-x-4 ml-auto">
                        <button className="border border-yellow-400 text-yellow-400 px-4 py-2 rounded-md hover:bg-yellow-400 hover:text-black transition">
                            Contact us
                        </button>
                        <button className="bg-yellow-400 text-black px-4 py-2 rounded-md hover:bg-yellow-500 transition">
                            Reserve a Ride
                        </button>
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden ml-auto">
                        <button onClick={() => setIsOpen(true)}>
                            <Menu size={28} />
                        </button>
                    </div>
                </div>

                {/* Mobile Sidebar */}
                {isOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
                        <div className="fixed top-0 left-0 h-full w-72 bg-white text-black shadow-lg flex flex-col justify-between border-r-4 border-yellow-400">
                            {/* Top */}
                            <div>
                                <div className="flex justify-between items-center p-4 border-b">
                                    <Image src="/navlogo.png" alt="Logo" width={50} height={50} />
                                    <button onClick={() => setIsOpen(false)} className="text-black">
                                        <X size={28} />
                                    </button>
                                </div>

                                <div className="flex flex-col space-y-2 p-4">
                                    <a href="#" className="py-2">Home</a>
                                    <a href="#" className="py-2">Our Fleet</a>

                                    {/* Mobile Services */}
                                    <div>
                                        <button
                                            className="flex justify-between items-center w-full py-2"
                                            onClick={() => setServicesOpen(!servicesOpen)}
                                        >
                                            <span>Services</span>
                                            <ChevronDown size={18} />
                                        </button>
                                        {servicesOpen && (
                                            <div className="ml-4 space-y-2">
                                                <a href="#">Departure</a>
                                                <a href="#">Ground Transportation</a>
                                                <a href="#">VIP and Executive Travel</a>
                                                <a href="#">SUV and Stretch Limo</a>
                                                <a href="#">Events and Destinations</a>
                                                <a href="#">Yacht Charter Referral</a>
                                                <a href="#">Short Trip and Other</a>
                                            </div>
                                        )}
                                    </div>

                                    {/* Mobile Events */}
                                    <div>
                                        <button
                                            className="flex justify-between items-center w-full py-2"
                                            onClick={() => setEventsOpen(!eventsOpen)}
                                        >
                                            <span>Tours & Events</span>
                                            <ChevronDown size={18} />
                                        </button>
                                        {eventsOpen && (
                                            <div className="ml-4 space-y-2">
                                                <a href="#">Wedding</a>
                                                <a href="#">Birthday Parties</a>
                                                <a href="#">Bahamas Site Tour</a>
                                                <a href="#">Prom</a>
                                                <a href="#">Funeral</a>
                                                <a href="#">Point-to-Point</a>
                                            </div>
                                        )}
                                    </div>

                                    <a href="#" className="py-2">About us</a>
                                </div>
                            </div>

                            {/* Bottom Buttons */}
                            <div className="p-4 flex space-x-2">
                                <button className="w-1/2 border border-yellow-400 text-yellow-400 px-4 py-2 rounded-md">
                                    Contact us
                                </button>
                                <button className="w-1/2 bg-yellow-400 text-black px-4 py-2 rounded-md">
                                    Reserve a Ride
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
            <HeroSection />

        </>


    );
};

export default Navbar;
