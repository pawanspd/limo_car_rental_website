import React from "react";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div className="bg-slate-950 w-full text-gray-300 relative pt-8 mt-8">

      {/* 🔹 Top Info Bar (hidden on mobile) */}
   <div className="relative hidden sm:block">
  <div
    className="absolute mt-5 -top-30 z-10 inset-x-0 mx-auto w-[90%] 
               bg-gray-100 rounded-lg shadow-md p-4 
               flex flex-col sm:flex-row divide-x divide-gray-400
               text-black text-sm md:text-base font-normal"
  >
    {/* Contact Numbers */}
    <div className="flex-1 px-4">
      <div className="flex items-center gap-2 mb-2">
        <Image src="/call.png" alt="Call Icon" width={20} height={20} />
        <h2 className="font-semibold">Contact Numbers</h2>
      </div>
      <p>24/7 Service Line: +1 (242) 801-LIMO (5466)</p>
      <p>U.S. Line: +1 (917) 338-2321</p>
      <p>Local: +1 (242) 328-5555, +1 (242) 326-3333</p>
    </div>

    {/* Office Hours */}
    <div className="flex-1 px-4">
      <div className="flex items-center gap-2 mb-2">
        <Image src="/time.png" alt="Time Icon" width={20} height={20} />
        <h2 className="font-semibold">Office Hours</h2>
      </div>
      <p>Sunday – Saturday</p>
      <p>Eastern: 8:00 AM – 5:00 PM</p>
      <p>Central: 7:00 AM – 4:00 PM</p>
      <p>Mountain: 6:00 AM – 3:00 PM</p>
      <p>Pacific: 5:00 AM – 2:00 PM</p>
    </div>

    {/* Business Address */}
    <div className="flex-1 px-4">
      <div className="flex items-center gap-2 mb-2">
        <Image src="/location.png" alt="Location Icon" width={20} height={20} />
        <h2 className="font-semibold">Business Address</h2>
      </div>
      <p>First Choice Limo & Taxi Dispatch</p>
      <p>Soldier Road P.O. Box SP-63851</p>
    </div>

    {/* Email */}
    <div className="flex-1 px-4">
      <div className="flex items-center gap-2 mb-2">
        <Image src="/email.png" alt="Email Icon" width={20} height={20} />
        <h2 className="font-semibold">Email</h2>
      </div>
      <p>
        <a href="mailto:info@fchoicelimo.com" className="hover:underline">
          info@fchoicelimo.com
        </a>
      </p>
    </div>
  </div>
</div>


      {/* 🔹 Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-40 pb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Column 1 - Logo & About */}
        <div>
          <Image
            src="/footer_logo.png"
            alt="Logo"
            width={120}
            height={200} 
            className="mb-4 h-20 object-contain"
          />
          <p className="text-sm leading-relaxed">
            We are proud to say that we have the finest transportation fleet available in The Bahamas, including Stretch Limos/SUVs, Lincoln Town Cars, Executive Vans, Luxury Sedans, and more.
          </p>

          {/* Social Icons */}
          <div className="flex flex-wrap mt-4 gap-3">
            <span className="cursor-pointer rounded-full p-2 bg-black">
              <Facebook size={18} />
            </span>
            <span className="cursor-pointer rounded-full p-2 bg-black">
              <Twitter size={18} />
            </span>
            <span className="cursor-pointer rounded-full p-2 bg-black">
              <Instagram size={18} />
            </span>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ol className="list-[square] marker:text-yellow-400 pl-6 space-y-2 text-sm md:text-base text-gray-300">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Refund & Cancellation</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">FAQ</a></li>
          </ol>
        </div>

        {/* Column 3 - Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          <ol className="list-[square] marker:text-yellow-400 pl-6 space-y-2 text-sm md:text-base text-gray-300">
            <li><a href="#">Departure</a></li>
            <li><a href="#">Events & Destinations</a></li>
            <li><a href="#">Ground Transportation</a></li>
            <li><a href="#">VIP and Executive Travel</a></li>
            <li><a href="#">SUV and Stretch Limo Services</a></li>
            <li><a href="#">Yacht Charter Referral</a></li>
            <li><a href="#">Short Trip & Other Services</a></li>
          </ol>
        </div>

        {/* Column 4 - Recent Posts */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Posts</h3>
          <ul className="list-[square] marker:text-yellow-400 pl-6 space-y-2 text-sm md:text-base text-gray-300">
            <li><a href="#">Top 5 Luxury Cars in The Bahamas</a></li>
            <li><a href="#">Why Choose Us for Corporate Travel</a></li>
            <li><a href="#">Travel in Style: Airport Pickup Guide</a></li>
          </ul>
        </div>
      </div>

      {/* 🔹 Bottom Bar */}
      <div className="pt-4 pb-6 flex flex-col sm:flex-row justify-between items-center text-xs md:text-sm text-gray-400 px-6 border-t border-gray-700">
        <p>© 2025 Company Name. All Rights Reserved.</p>
        <div className="flex flex-wrap gap-6 mt-2 sm:mt-0">
          <a href="#" className="hover:text-white">Career</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
