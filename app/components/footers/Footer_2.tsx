"use client";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import { megaMenuData } from "../navbar/utils/navbar_2_data";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#5E936C] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {/* Brand & Social */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <div className="mb-4">
                {/* <Image
                  src={logo}
                  alt="YourShop Logo"
                  width={140}
                  height={40}
                  priority
                  className="object-contain"
                /> */}
                <h1>Logo</h1>
              </div>
            </Link>
          </div>

          {/* Quick Navigation */}
          {megaMenuData?.map((main, index) => (
            <div className="col-span-1" key={index}>
              <h3 className="text-lg font-semibold mb-4">
                {main.MainCategoryName}
              </h3>
              <div className="space-y-2">
                {main.Category.map((cat, idx) => (
                  <div key={idx} className="mb-1">
                    <Link
                      href={cat.link}
                      className="text-[#E8FFD7] hover:text-white transition-colors"
                    >
                      {cat.categoryName}
                    </Link>

    </footer>
  );
}
