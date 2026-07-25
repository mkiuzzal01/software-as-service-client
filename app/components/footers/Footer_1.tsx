"use client";
import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  CreditCard,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
} from "lucide-react";

const footerSections = {
  customerService: {
    title: "Customer Service",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "Track Your Order", href: "/track-order" },
      { label: "Returns & Exchanges", href: "/returns" },
      { label: "Shipping Information", href: "/shipping" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  aboutUs: {
    title: "About TRONICS",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press Releases", href: "/press" },
      { label: "Corporate Responsibility", href: "/corporate" },
      { label: "Affiliate Program", href: "/affiliate" },
      { label: "Bulk Orders", href: "/bulk" },
    ],
  },
  categories: {
    title: "Product Categories",
    links: [
      { label: "Smartphones", href: "/smartphones" },
      { label: "Laptops & Computers", href: "/laptops" },
      { label: "Audio & Headphones", href: "/audio" },
      { label: "Gaming", href: "/gaming" },
      { label: "Smart Home", href: "/smart-home" },
      { label: "Accessories", href: "/accessories" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Warranty", href: "/warranty" },
      { label: "Security", href: "/security" },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/tronics", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/tronics", label: "Twitter" },
  {
    icon: Instagram,
    href: "https://instagram.com/tronics",
    label: "Instagram",
  },
  { icon: Youtube, href: "https://youtube.com/tronics", label: "YouTube" },
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/tronics",
    label: "LinkedIn",
  },
];

const paymentMethods = [
  "Visa",
  "Mastercard",
  "American Express",
  "PayPal",
  "Apple Pay",
  "Google Pay",
];

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $50",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "SSL encrypted checkout",
  },
  {
    icon: Phone,
    title: "24/7 Support",
    description: "Expert customer service",
  },
];


export default function Footer_1() { return null; }
