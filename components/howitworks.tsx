"use client";

import Image from "next/image";

export default function HowItWorks() {
  return (
    <section
      id="howitworks"
      className="w-full relative text-white py-20 px-4 md:px-12 lg:px-24"
    >
      {/* Glow Image Behind All */}
      <Image
        src="/images/Glow5.svg"
        alt="Phex Glow"
        width={100}
        height={40}
        className="absolute hidden md:block left-1/2 -bottom-28 -translate-x-1/2 pointer-events-none w-[65rem] h-auto z-[-1]"
      />

      <div className="max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-5 mx-auto relative z-10">
        {/* Column 1 */}
        <div>
          <div className="mb-8">
            <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] md:text-[44px] text-4xl text-center md:text-left font-black">
              Phex Simplified
            </h2>
            <p className="md:text-base text-center md:text-left text-gray-300 mt-2 max-w-xl">
              Discover how to unlock seamless swaps, meme alpha, and AI-powered
              degen trades — all in a few clicks.
            </p>
          </div>
          

          {/* Card 1 */}
          <div className="bg-gradient-to-t from-[#00D985] via-[#00B199] to-[#00869F] p-[0.5px] rounded-xl">
            <div className="bg-[#0f0f0f] rounded-xl p-3">
              <div className="mb-4">
                <Image
                  src="/images/wallet-icon.svg"
                  alt="wallet"
                  width={100}
                  height={100}
                  className="w-full h-auto"
                />
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-white font-semibold mb-2 text-lg">
                  1. Connect Your Wallet
                </h3>
                <p className="text-gray-400 text-xs">
                  Seamlessly connect your preferred Web3 wallet — MetaMask,
                  WalletConnect, Phantom, or Coinbase Wallet. Your journey
                  begins here.
                  <br />
                  <br />
                  <span className="text-white italic">
                    No sign-ups. No KYC. Just DeFi Freedom.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col justify-between">
          {/* Card 2 */}
          <div className="bg-gradient-to-t from-[#00D985] via-[#00B199] to-[#00869F] p-[0.5px] rounded-xl">
            <div className="bg-[#0f0f0f] rounded-xl p-2">
              <div className="mb-4">
                <Image
                  src="/images/swap-icon.svg"
                  alt="swap"
                  width={100}
                  height={100}
                  className="w-full h-auto"
                />
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-white font-semibold mb-2 text-lg">
                  2. Swap Instantly
                </h3>
                <p className="text-gray-400 text-xs">
                  Access lightning-fast swaps across multiple chains with deep
                  liquidity. Phex automatically routes your trade for the best
                  price, lowest slippage, and lowest fees.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-t from-[#00D985] via-[#00B199] to-[#00869F] p-[0.5px] rounded-xl">
            <div className="bg-[#0f0f0f] rounded-xl p-3">
              <div className="mb-4">
                <Image
                  src="/images/chart-icon.svg"
                  alt="meme chart"
                  width={100}
                  height={100}
                  className="w-full h-auto"
                />
              </div>
              <div className="px-6 pb-6">
                <h3 className="text-white font-semibold mb-2 text-lg">
                  3. Trade Memecoins
                </h3>
                <p className="text-gray-400 text-xs">
                  Dive into the curated world of memecoins. Track trending
                  tokens, view real-time performance, and uncover emerging degen
                  gems with on-chain data and community sentiment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 */}
        <div className="bg-gradient-to-t from-[#00D985] via-[#00B199] to-[#00869F] p-[0.5px] rounded-xl">
          <div className="bg-[#0f0f0f] rounded-xl p-3 h-full">
            <div className="mb-4">
              <Image
                src="/images/stocks-icon.svg"
                alt="stocks"
                width={100}
                height={100}
                className="w-full h-[22rem] object-cover rounded-t-xl"
              />
            </div>
            <div className="px-6 pb-6">
              <h3 className="text-white font-semibold mb-2 text-lg">
                4. Trade Stocks & Forex
              </h3>
              <p className="text-gray-400 text-xs">
                Access tokenized stocks and global currency pairs seamlessly —
                all from your crypto wallet.
                <br />
                <br />
                <br />
                <span>
                  Trade top-performing U.S. equities like Apple, Tesla, and
                  Amazon, along with major forex pairs such as EUR/USD and
                  GBP/JPY — 24/7, with no brokers, paperwork, or geographic
                  restrictions.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
