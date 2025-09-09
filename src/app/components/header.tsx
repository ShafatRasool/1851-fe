"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube
} from "react-icons/fa6";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<number | null>(null);

  const menuItems = [
    { title: "HOW TO BUY A FRANCHISE" },
    { title: "HOW TO GROW A FRANCHISE" },
    { title: "FRANCHISE RESOURCES" }
  ];

  const dropdownOptions = ["a", "b", "c", "d"];

  return (
    <header className="w-full text-white shadow-md fixed top-0 left-0 z-50">
      {/* Top row (only visible on md+) */}
      <div className="hidden md:flex justify-center bg-[#092138] text-xs lg:text-sm py-2">
        <div className="flex justify-between items-center max-w-screen-xl w-full px-4 lg:px-8">
          <div className="flex items-center space-x-4 lg:space-x-6">
            <Link href="#" className="flex items-center space-x-1 hover:text-pink-500">
              <Image src="https://images.1851dev.com/static/1851_footer.svg" alt="Logo" width={15} height={15} />
            </Link>
            <Link href="#" className="flex items-center space-x-1 hover:text-pink-500">
              <span>🐃</span>
              <span>1851 GROWTH CLUB</span>
            </Link>
            <Link href="#" className="flex items-center space-x-1 hover:text-pink-500">
              <span>🗂</span>
              <span>ESTATENVY</span>
            </Link>
            <Link href="#" className="flex items-center space-x-1 hover:text-pink-500">
              <span>✈️</span>
              <span>ROOM 1903</span>
            </Link>
            <Link href="#" className="flex items-center space-x-1 hover:text-pink-500">
              <span>🌟</span>
              <span>STACHECOW</span>
            </Link>
          </div>

          <div className="flex items-center space-x-3 lg:space-x-4 text-base ml-4">
            <Link href="#" aria-label="Facebook" className="hover:text-pink-500"><FaFacebookF /></Link>
            <Link href="#" aria-label="Instagram" className="hover:text-pink-500"><FaInstagram /></Link>
            <Link href="#" aria-label="Twitter" className="hover:text-pink-500"><FaXTwitter /></Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-pink-500"><FaLinkedinIn /></Link>
            <Link href="#" aria-label="YouTube" className="hover:text-pink-500"><FaYoutube /></Link>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between px-4 lg:px-8 h-[82px] max-w-screen-xl mx-auto relative bg-[#0b3a66] 
                      rounded-bl-[3rem] rounded-br-[3rem] md:rounded-bl-[3rem] md:rounded-br-[3rem] 
                      sm:rounded-none transition-all duration-200">
        {/* Left logo */}
        <div className="flex items-center flex-shrink-0">
          <Image src="https://images.1851dev.com/static/1851_footer.svg" alt="Logo" width={40} height={40} />
          {/* Show name only on small screens */}
          <span className="ml-2 font-semibold text-sm sm:hidden">1851</span>
        </div>

        {/* Desktop menu + Search + Subscribe */}
        <div className="flex items-center flex-1 justify-between relative">
          <nav className="hidden md:flex space-x-6 lg:space-x-8 font-semibold text-xs lg:text-sm relative z-50">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="relative px-2 hover:text-pink-500 cursor-pointer"
                onMouseEnter={() => setDropdownOpen(index)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                {item.title} <span className="text-pink-500">▼</span>
                {dropdownOpen === index && (
                  <div className="absolute top-full left-0 mt-1 bg-[#0d2b5a] text-white rounded-md shadow-lg w-28 py-1 z-50">
                    {dropdownOptions.map((opt, i) => (
                      <div key={i} className="px-2 py-1 hover:bg-pink-600/20">{opt}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search + Subscribe hidden on small screens */}
          <div className="hidden md:flex items-center space-x-3 mr-[100px]">
            <button className="bg-white text-pink-600 p-2 rounded-md hover:bg-pink-50">🔍</button>
            <button className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-bold px-4 lg:px-6 py-1.5 lg:py-2 rounded-md hover:opacity-90 text-xs lg:text-sm">
              SUBSCRIBE
            </button>
          </div>
        </div>

        {/* Menu button (always visible on small screens) */}
        <button
          className="flex md:hidden bg-[#FF007A] h-[50px] w-[50px] items-center justify-center text-white rounded overflow-hidden"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="text-[28px] h-[28px] leading-6 scale-x-[1.3]">☰</span>
        </button>

        {/* Curved MENU button for desktop */}
        <button
          className="hidden md:flex absolute right-0 bottom-0 bg-[#FF007A] h-[82px] w-[92px] flex-col items-center justify-center text-white rounded-br-[3rem] overflow-hidden"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="text-[35px] h-[30px] leading-6 scale-x-[1.4]">☰</span>
          <span className="text-[0.625rem] tracking-[0.2em] leading-[122%] font-[500] font-Proxima">MENU</span>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0d2b5a] px-4 py-4 space-y-4 border-t border-gray-700 z-50">
          <nav className="flex flex-col space-y-3 font-semibold text-sm">
            {menuItems.map((item, idx) => (
              <Link key={idx} href="#" className="hover:text-pink-500">{item.title}</Link>
            ))}
          </nav>
          <button className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-bold px-6 py-2 rounded-md hover:opacity-90">
            SUBSCRIBE
          </button>
        </div>
      )}
    </header>
  );
}
