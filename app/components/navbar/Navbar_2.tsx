"use client";
import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import {
  ChevronDown,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Home as HomeIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
// import logo from "../../../public/assets/logo/logo1.png";
import { cn } from "@/lib/utils";
import { megaMenuData } from "./utils/navbar_2_data";
import TopBar_2 from "../top-bar/TopBar_2";

export default function Navbar_2() {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClosingMenu, setIsClosingMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [expandedAccordion, setExpandedAccordion] = useState<number | false>(
    false
  );

  const handleMouseEnter = (index: number) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(index);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 100);
  };

  const handleOpenMobileMenu = () => {
    setIsClosingMenu(false);
    setIsMobileMenuOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleCloseMobileMenu = () => {
    setIsClosingMenu(true);
    setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsClosingMenu(false);
      document.body.style.overflow = "auto";
    }, 400);
  };

  useEffect(() => {
    setIsMounted(true);
    setIsScrolled(window.scrollY > 0);
  }, []);

  useLayoutEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="relative">
      <header
        className={cn(
          "sticky top-0 z-50",
          "bg-[#93DA97]",
          "transition-shadow duration-300 ease-in-out",
          isMounted && isScrolled ? "shadow-md" : "shadow-sm"
        )}
      >
        {/* TopBar would be another component you'd need to convert */}
        <TopBar_2 />

        <div
          className={cn(
            "transition-all duration-300 ease-in-out",
            isMounted && isScrolled ? "py-2" : "py-4"
          )}
        >
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div
              onClick={() => setActiveMenu(null)}
              className="w-20 h-12 flex items-center"
            >
              <Link href="/">
                {/* <Image
                  src={logo}
                  alt="Company Logo"
                  width={isMounted && isScrolled ? 60 : 80}
                  height={isMounted && isScrolled ? 40 : 50}
                  className="transition-all duration-300 ease-in-out object-contain"
                  priority
                /> */}
                <h1>Logo</h1>
              </Link>
            </div>

            <nav className="hidden lg:flex gap-4 items-center">
              <div>
                <Link href="/">
                  <button className="p-2 rounded-full hover:bg-gray-100">
                    <HomeIcon className="w-5 h-5" />
                  </button>
                </Link>
              </div>
              {megaMenuData.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveMenu(null)}
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onMouseLeave={handleMouseLeave}
                  className="relative"
                >
                  <Link href={item.link}>
                    <button
                      className={cn(
                        "flex items-center px-4 py-2 font-medium",
                        "transition-colors duration-200",
                        "hover:text-orange-500 hover:bg-transparent"
                      )}
                    >
                      {item.MainCategoryName}
                      <ChevronDown
                        size={16}
                        className={cn(
                          "transition-transform duration-200 ml-1",
                          activeMenu === idx ? "rotate-180" : "rotate-0"
                        )}
                      />
                    </button>
                  </Link>
                </div>
              ))}
            </nav>

          </div>
        </div>
      </header>
    </div>
  );
}
