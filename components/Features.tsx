"use client";

import Image from "next/image";

export default function Features() {
  return (
    <section id="features" className=" text-white md:py-32 px-6 md:px-24 max-w-7xl mx-auto pt-32">
      <div className="text-center mb-14">
        <h2 className="text-transparent md:max-w-lg mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] md:text-[44px] text-4xl font-black">
          Our Core Features
        </h2>

        <p className="md:text-lg text-gray-300 mt-2 max-w-sm mx-auto">
          These aren’t just features — they’re your competitive edge in a
          decentralized world.
        </p>
      </div>
         
          <h2 className="text-transparent max-w-lg mx-auto text-center bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-3xl font-semibold">
          Swap Modes That Bend Reality
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-10">
          {/* Left column full-height */}
          <div className="bg-gradient-to-b from-[#00D985] via-[#00B199] to-[#00869F] p-[1px] rounded-2xl">
          <div className="bg-[#191919] rounded-2xl p-2 pb-10 flex flex-col justify-between h-full">
            <Image
              src="/images/features/ape-mode.svg"
              alt="Ape Mode"
              className="w-auto h-auto object-contain mb-4"
              width={400}
              height={300}
            />
            <div className="px-6">
              <div className="flex items-center gap-2 mb-1">
                <Image src="/images/icons/ape.svg" alt="Ape Icon" width={24} height={24} />
                <h4 className="text-transparent  bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] font-semibold">
                  Ape Mode Swap
                </h4>
              </div>
              <p className="text-sm text-gray-300">
                A fast, bot-like swapping experience designed for speed.
                Instantly execute token swaps with minimal delay and real-time
                pricing — ideal for memecoins.
              </p>
            </div>
          </div>
          </div>

          {/* Right column grid */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-4">
            {/* First row - Privacy Swap full width */}
            <div className="md:col-span-2 bg-gradient-to-b from-[#00D985] via-[#00B199] to-[#00869F] p-[1px] rounded-2xl md:h-40">
            <div className=" md:flex bg-[#191919] rounded-2xl p-2 h-full grid">
              <Image
                src="/images/features/privacy-swap.svg"
                alt="Privacy Swap"
                className="w-full h-full object-contain mb-4"
                width={400}
                height={200}
              />
              <div className="h-full flex flex-col justify-center px-6 md:px-0">
                <div className="flex items-center gap-2 mb-1">
                    <Image src="/images/icons/security.svg" alt="Ape Icon" width={24} height={24} />
                  <h4 className="text-transparent  bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] font-semibold">
                    Privacy Swap
                  </h4>
                </div>
                <p className="text-sm text-gray-300">
                  Swap tokens anonymously with enhanced privacy
                  protection—keeping your trades and wallet activity
                  confidential.
                </p>
              </div>
            </div>
            </div>

            {/* Second row - Bridge */}
            <div className="bg-gradient-to-b from-[#00D985] via-[#00B199] to-[#00869F] p-[1px] rounded-2xl">
            <div className="bg-[#191919] rounded-2xl p-2 pb-10 pt-10 h-full">
              <Image
                src="/images/features/bridge.svg"
                alt="Bridge"
                className="w-full h-auto object-contain mb-4"
                width={400}
                height={200}
              />
              <div className="px-6">
              <div className="flex items-center gap-2 mb-1">
                <Image src="/images/icons/bridge.svg" alt="Ape Icon" width={24} height={24} />
                <h4 className="text-transparent  bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] font-semibold">Bridge</h4>
              </div>
              <p className="text-sm text-gray-300">
                Securely transfer your assets from one blockchain to another.
                PHEX bridges ensure smooth, reliable cross-chain movement
                without relying on third-party tools.
              </p>
              </div>
            </div>
            </div>

            {/* Second row - Multi-Chain Swap */}
            <div className="bg-gradient-to-b from-[#00D985] via-[#00B199] to-[#00869F] p-[1px] rounded-2xl">
            <div className="bg-[#191919] rounded-2xl p-2 pb-10 pt-10 h-full">
              <Image
                src="/images/features/multi-chain.svg"
                alt="Multi Chain"
                className="w-full h-auto object-contain mb-4"
                width={400}
                height={200}
              />
              <div className="px-6">
              <div className="flex items-center gap-2 mb-1">
                <Image src="/images/icons/swap.svg" alt="Ape Icon" width={24} height={24} />
                <h4 className="text-transparent  bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] font-semibold">
                  Multi-Chain Swap
                </h4>
              </div>
              <p className="text-sm text-gray-300">
                Instant, low-fee swaps across chains. Trade assets fast with
                deep liquidity, minimal slippage, and no middlemen.
              </p>
              </div>
            </div>
            </div>
          </div>
        
      </div>
    </section>
  );
}
