'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const router = useRouter();
const pathname = usePathname();


  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
    }, 500); // 2 seconds delay before reverting
  };

  const showComingSoon = isHovered || isClicked;

  const navLinks = [
    { label: 'About Phex', href: '/#howitworks' },
    { label: 'Features', href: '/#features' },
    { label: 'Tokenomics', href: '/#tokenomics' },
    { label: 'Team', href: '/team' },
    { label: 'Roadmap', href: '/#roadmap' },
  ];

  // Disable scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  }, [isOpen]);

  return (
    <nav className="w-full bg-black py-5 px-6 md:px-16 flex items-center justify-between fixed top-0 left-0 z-50 shadow-lg">
      {/* Logo */}
      <div className="flex items-center gap-2">
  <Link href="/">
    <Image
      src="/images/logo.svg"
      alt="Phex Logo"
      width={100}
      height={40}
      className="cursor-pointer"
    />
  </Link>
</div>


      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6 text-sm text-white">
  {navLinks.map((link) => {
    const isHashLink = link.href.startsWith('/#');

    return isHashLink ? (
      <button
        key={link.href}
        onClick={() => {
          // Fix: use link inside map
          const [_, hash] = link.href.split('#');
          if (pathname !== '/') {
            // Navigate to home and scroll to hash
            window.location.href = `/${hash ? `#${hash}` : ''}`;
          } else {
            const el = document.getElementById(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="hover:text-[#33E1A1] text-left"
      >
        {link.label}
      </button>
    ) : (
      <Link
        key={link.href}
        href={link.href}
        className="hover:text-[#33E1A1]"
      >
        {link.label}
      </Link>
    );
  })}
</div>


      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Launch Button (Desktop only) */}
      <div className="hidden md:block">
         <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`md:px-5 py-2 rounded-md text-base font-bold transition-all duration-300
        ${showComingSoon
          ? 'bg-gradient-to-r from-white to-[#3FEFC9] text-black'
          : 'bg-gradient-to-r from-[#009F63] via-[#00B199] to-[#00869F] text-white'
        }`}
    >
      {showComingSoon ? 'Coming Soon' : 'Launch dApp'}
    </button>
      </div>

      {/* Mobile Slide-in Fullscreen Dropdown */}
      <div
        className={`fixed top-0 right-0 h-screen w-full bg-[#0a0a0a] z-40 p-6 transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header with logo and close button */}
        <div className="flex items-center justify-between mb-8">
          <Image src="/images/logo.svg" alt="Phex Logo" width={100} height={40} />
          <button onClick={() => setIsOpen(false)} className="text-white">
            <X size={24} />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col space-y-5 h-full pt-16">
           {navLinks.map((link) => {
  const isHashLink = link.href.startsWith('/#');

  return isHashLink ? (
    <button
      key={link.href}
      onClick={() => {
        const [_, hash] = link.href.split('#');

        // Close mobile menu
        setIsOpen(false);

        if (pathname !== '/') {
          // Navigate to home with hash
          window.location.href = `/${hash ? `#${hash}` : ''}`;
        } else {
          // Already on home, scroll to section
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }}
      className="hover:text-[#33E1A1] text-left"
    >
      {link.label}
    </button>
  ) : (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => {
        setIsOpen(false); // ✅ close dropdown on link click
      }}
      className="hover:text-[#33E1A1]"
    >
      {link.label}
    </Link>
  );
})}


          {/* <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="mt-20 bg-gradient-to-r from-[#009F63] via-[#00B199] to-[#00869F] text-white text-sm px-4 py-3 rounded-md font-medium hover:opacity-90 transition text-center"
          >
            Launch dApp
          </Link> */}

           <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`md:px-5 py-2 mt-20 rounded-md text-base font-bold transition-all duration-300
        ${showComingSoon
          ? 'bg-gradient-to-r from-white to-[#3FEFC9] text-black'
          : 'bg-gradient-to-r from-[#009F63] via-[#00B199] to-[#00869F] text-white'
        }`}
    >
      {showComingSoon ? 'Coming Soon' : 'Launch dApp'}
    </button>
        </div>
      </div>
    </nav>
  );
}
