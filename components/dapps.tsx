'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const dapps = [
  {
    name: ' Ape Mode Swap',
    description: (
      <>
        <strong>Zero delay. Zero confirmation drag. Just pure swap velocity.</strong><br />
        ApeMode is our ultra-optimized swap route for traders who want to move in milliseconds — built for memecoins, sniping, and fast-paced plays.
      </>
    ),
     image: '/images/dapps/Ape.svg',
    icon: '/images/icons/ape.svg',
  },
  {
    name: ' Multi-Chain Swap',
    description:
      'Swap assets across chains without the bridge headache. Trade ETH to SOL, AVAX to USDT, or BNB to ARB — all from one place.',
    image: '/images/dapps/Swap.svg',
    icon: '/images/icons/swap.svg',
  },
  {
    name: 'Privacy Swap',
    description:
      'Your trades. Your business. Privacy Swap encrypts your transaction path, using stealth routing and relayers to break traceable patterns.',
    image: '/images/dapps/Privacy.svg',
    icon: '/images/icons/security.svg',
  },
  {
    name: 'Bridge',
    description:
      'When you need a dedicated bridge, Phex makes it painless. Bridge tokens from one chain to another securely, using trusted infrastructure like LayerZero, Axelar, or Wormhole',
    image: '/images/dapps/Bridge.svg',
    icon: '/images/icons/bridge.svg',
  },
];

// Import arrow icons
import leftArrow from '/public/images/leftarrow.svg';
import rightArrow from '/public/images/rightarrow.svg';

export default function Dapps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      scrollToIndex((activeIndex + 1) % dapps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex, isHovered]);

  const scrollToIndex = (index: number) => {
    setActiveIndex(index);
    containerRef.current?.scrollTo({
      left: index * containerRef.current.offsetWidth,
      behavior: 'smooth',
    });
  };

  const handleArrowClick = (direction: 'left' | 'right') => {
    const newIndex =
      direction === 'left'
        ? (activeIndex - 1 + dapps.length) % dapps.length
        : (activeIndex + 1) % dapps.length;
    scrollToIndex(newIndex);
  };

  return (
    <section
  
      className="w-full  relative bg-black text-white py-36 px-4 md:px-12 lg:px-24"
    >
     

      <div className="absolute top-[17.5rem] left-0 w-full h-auto z-0 overflow-hidden pointer-events-none rounded-2xl hidden md:block">
              <Image
                src="/images/Glow8.svg"
                alt="Background Grid"
                width={1200}
                height={1200}
                className="w-full mx-auto h-[50rem] rotate-180"
                priority
              />
            </div>

      <div className="max-w-7xl mx-auto relative z-10 hidden md:block">
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => handleArrowClick('left')}
            className="absolute -left-10 top-1/2 -translate-y-1/2 z-20 rounded-full"
          >
            <Image src="/images/leftarrow.svg" alt="Left" width={50} height={50} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => handleArrowClick('right')}
            className="absolute -right-10 top-1/2 -translate-y-1/2 z-20 rounded-full"
          >
            <Image src="/images/rightarrow.svg" alt="Right" width={50} height={50} />
          </button>

          {/* Slides */}
          <div
            ref={containerRef}
            className="flex transition-transform duration-700 ease-in-out snap-x snap-mandatory overflow-x-auto touch-pan-x"
            style={{
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            {dapps.map((item, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 snap-center px-4"
                style={{ scrollSnapAlign: 'center' }}
              >
                <div className="text-center mb-10 w-full flex flex-col justify-center items-center">
                  <div className="w-lg flex mx-auto justify-center items-center gap-3">
                    <Image src={item.icon} alt="Icon" width={40} height={40} />
                    <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-2xl md:text-4xl font-black mb-2">
                      {item.name}
                    </h2>
                  </div>
                  <p className="text-gray-300 text-sm max-w-2xl mx-auto text-center">
                    {item.description}
                  </p>
                </div>
                <div className="relative shadow-md pt-20">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={1400}
                    height={800}
                    className="w-9/12 mx-auto h-auto "
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* Mobile version – vertical stack */}
<div className="block md:hidden relative z-10 space-y-16">
  {dapps.map((item, index) => (
    <div key={index} className="w-full">
      <div className="text-center mb-6 flex flex-col justify-center items-center px-4">
        <div className="flex mx-auto justify-center items-center gap-3 mb-2">
          <Image src={item.icon} alt="Icon" width={36} height={36} />
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-xl font-bold">
            {item.name}
          </h2>
        </div>
        <p className="text-gray-300 text-sm text-center">{item.description}</p>
      </div>
      <div className="relative shadow-md">
        <Image
          src={item.image}
          alt={item.name}
          width={600}
          height={400}
          className="w-11/12 mx-auto h-auto rounded-md"
        />
      </div>
    </div>
  ))}
</div>

    </section>
  );
}
