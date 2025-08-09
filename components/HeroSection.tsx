'use client';

import React, { useEffect, useState } from "react";

const HeroSection = () => {
  const words = ['Smarter', 'Faster', 'Better'];
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => {
      setIsClicked(false);
    }, 500); // 2 seconds delay before reverting
  };

  const showComingSoon = isHovered || isClicked;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % words.length);
    }, 2000); // change every 2 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="relative w-full md:h-screen bg-black text-white overflow-hidden md:mt-16 pt-44 md:pt-0 pb-5 md:pb-0 px-4 md:px-0">
      {/* Background Gradient Overlay for Blending */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-black via-transparent to-black" />

      {/* Optional: bottom-to-top fade blend */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-black/10" />

      {/* Main container */}
      <div className="relative z-30 flex items-center justify-between h-full w-full mx-auto">
        {/* Left Text Content */}
        
        <div className="md:max-w-xl text-center md:text-left space-y-6 md:absolute left-16 top-1/2 md:transform md:-translate-y-1/2 z-30">
          <h1 className="md:text-[70px] text-4xl font-[Satoshi] font-bold md:leading-20">
            Swap{' '}
      <span className="text-[#009F63]">
        {words[current]}
      </span>
      ,<br />
            Trade Freely,<br />
            <span className="text-white">Own Every Move.</span>
          </h1>
          <p className="text-lg text-gray-300 ">
            Power your portfolio with lightning-fast swaps, tokenized assets, and multi-market
            access — all from one decentralized platform.
          </p>
          <div className="flex flex-col md:flex-row md:space-x-4  space-y-4 md:space-y-0 w-60 mx-auto md:w-auto">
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
            <a
  href="http://t.me/phexportal" // <-- replace with your real Telegram link
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="bg-[#191919] text-white md:px-5 py-2 rounded-md text-base font-bold">
    Join Community
  </button>
</a>

          </div>
        </div>

        {/* Right-side 3D Video with blend */}
        <div className="w-full md:block hidden">
          <div className="relative w-[130%]  z-20 ">
                    {/* <div className="absolute z-30 left-0 top-0 h-screen w-40 bg-gradient-to-r from-white via-white to-white/70"></div> */}

            <video
              src="/phexintro.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
