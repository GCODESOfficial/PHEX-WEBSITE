"use client";

import Image from "next/image";
import { X, Github, Globe, Youtube, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-black text-white py-10 px-6 md:px-16  text-sm relative">
      <div className="max-w-7xl mx-auto md:flex justify-between gap-8 space-y-20">
        {/* Logo and Description */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Image
              src="/images/logo.svg"
              alt="Phex Logo"
              width={100}
              height={40}
            />
          </div>
          <div className="border-b border-[#242424] pb-3">
            <p className=" text-base">Cross-Market Liquidity. Unified.</p>
          </div>

          {/* Socials */}
          <div className="flex space-x-4 mt-4">
           <a
  href="http://x.com/Phex_trade" // <-- Replace with your X/Twitter link
  target="_blank"
  rel="noopener noreferrer"
>
  <Image
    src="/images/socials/X.svg"
    alt="X"
    width={40}
    height={40}
    className="cursor-pointer"
  />
</a>

<a
  href="http://t.me/phexportal" // <-- Replace with your Telegram link
  target="_blank"
  rel="noopener noreferrer"
>
  <Image
    src="/images/socials/Telegram.svg"
    alt="Telegram"
    width={40}
    height={40}
    className="cursor-pointer"
  />
</a>

            <Image
              src="/images/socials/Email.svg"
              alt="Mail"
              width={40}
              height={40}
            />
          </div>
        </div>

<div className="md:flex w-4/7 justify-between space-y-20">
        {/* Quick Links */}
        <div className="space-y-2">
          <h4 className="font-semibold text-[#41C277]">Quick Links</h4>
          <ul className="space-y-1">
            <li>Swap</li>
            <li>Bridge</li>
            <li>Stocks & Forex</li>
            <li>Meme</li>
          </ul>
        </div>

        {/* Developers */}
        <div className="space-y-2">
          <h4 className="font-semibold text-[#41C277]">Developers</h4>
          <ul className=" space-y-1">
            <li>API Docs</li>
            <li>SDK Integration</li>
            <li>GitHub</li>
            <li>Build on Phex</li>
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-2">
          <h4 className="font-semibold text-[#41C277]">Resources</h4>
          <ul className=" space-y-1">
            <li>Whitepaper</li>
            <li>Tokenomics</li>
            <li>Blog</li>
            <li>Community Forum</li>
            <li>Tutorials</li>
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-2">
          <h4 className="font-semibold text-[#41C277]">Legal</h4>
          <ul className=" space-y-1">
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      </div>

      {/* Footer Note */}
      <div className="border-t border-[#242424] pt-6 mt-10 md:text-center text-white text-sm">
        © {year} Phex Protocol. All rights reserved
      </div>


     
    </footer>
  );
}
