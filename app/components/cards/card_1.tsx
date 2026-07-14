"use client";
import React, { useState } from "react";
import { Star, Heart, ShoppingCart, Eye } from "lucide-react";

export function Card_1({ product }: any) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-100">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col space-y-2">
          {product.isNew && (
            <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors group">
          <Heart className="w-4 h-4 text-gray-600 group-hover:text-red-500 transition-colors" />
        </button>

        {/* Product Image */}
        <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
          <div className="w-32 h-32 bg-gray-300 rounded"></div>
        </div>

        {/* Quick Action Buttons */}
        <div
          className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="flex space-x-2">
            <button className="flex-1 bg-white/90 backdrop-blur-sm text-gray-800 py-2 px-3 rounded-lg font-medium hover:bg-white transition-colors flex items-center justify-center space-x-2">
              <Eye className="w-4 h-4" />
              <span className="text-sm">Quick View</span>
            </button>
            <button
              disabled={!product.inStock}
              className={`flex-1 py-2 px-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                product.inStock
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-400 text-gray-200 cursor-not-allowed"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm">
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
