"use client";

import Image from "next/image";

export default function CoreFeatures() {
  return (
    <section id="features" className="w-full text-white py-20 px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex gap-20">
        {/* Left Section */}
        <div className="w-8/9">
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-2xl md:text-3xl font-semibold">
            Our Core Features
          </h2>
          <p className="text-gray-400 text-base mt-2 mb-6 max-w-sm">
            These aren’t just features — they’re your competitive edge in a
            decentralized world.
          </p>
          <ul className="space-y-4 text-xl font-semibold">
            <li className="flex items-center space-x-2">
              <span>
                <Image
                  src="/images/corelist.svg"
                  alt="Phex Logo"
                  width={20}
                  height={20}
                />
              </span>

              <span className="text-[#B1B1B1]">Swap</span>
            </li>
            <li className="flex items-center space-x-2">
              <span>
                <Image
                  src="/images/corelist.svg"
                  alt="Phex Logo"
                  width={20}
                  height={20}
                />
              </span>
              <span className="text-[#B1B1B1]">Bridge</span>
            </li>
            <li className="flex items-center space-x-2">
              <span>
                <Image
                  src="/images/corelist.svg"
                  alt="Phex Logo"
                  width={20}
                  height={20}
                />
              </span>

              <span className="text-[#B1B1B1]">Stock & Forex</span>
            </li>
            <li className="flex items-center space-x-2">
              <span>
                <Image
                  src="/images/corelist.svg"
                  alt="Phex Logo"
                  width={20}
                  height={20}
                />
              </span>

              <span className="text-[#B1B1B1]">Memecoins</span>
            </li>
            <li className="flex items-center space-x-2">
              <span>
                <Image
                  src="/images/corelist.svg"
                  alt="Phex Logo"
                  width={20}
                  height={20}
                />
              </span>

              <span className="text-[#B1B1B1]">Governance</span>
            </li>
          </ul>
        </div>

        {/* Right Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            {/* Swap */}
            <div className="relative bg-[#191919] border border-[#242424] rounded-xl overflow-hidden">
              <Image
                src="/images/swap-core.svg"
                alt="Swap"
                width={500}
                height={300}
                className="w-full h-auto"
              />
              <div className="absolute top-6 right-5 bg-[#242424] py-1 px-3 rounded-lg text-sm">Swap</div>
              <div className="p-2 pb-4 text-xs text-gray-300">
                Instant, low-fee swaps across chains. <br />
                Trade assets fast with deep liquidity, minimal slippage, and no
                middlemen — all in a few clicks.
              </div>
            </div>

            {/* Stock & Forex */}
            <div className="relative bg-[#191919] border border-[#242424] rounded-xl overflow-hidden">
              <Image
                src="/images/stocks-core.svg"
                alt="Stock & Forex"
                width={500}
                height={300}
                className="w-full h-auto"
              />
                            <div className="absolute top-6 right-5 bg-[#242424] py-1 px-3 rounded-lg text-sm">Stock & Forex</div>

              <div className="p-2 pb-4 text-xs text-gray-300">
                Access traditional markets — the crypto way. <br />
                Trade tokenized stocks and forex like Apple, Tesla, and EUR/USD
                24/7, straight from your wallet — no brokers, no borders.
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
            {/* Bridge */}
            <div className="relative bg-[#191919] border border-[#242424] rounded-xl overflow-hidden">
              <Image
                src="/images/bridge-core.svg"
                alt="Bridge"
                width={500}
                height={300}
                className="w-full h-auto"
              />
                                          <div className="absolute top-6 right-5 bg-[#242424] py-1 px-3 rounded-lg text-sm">Bridge</div>

              <div className="p-2 pb-4 text-xs text-gray-300">
                Bridge your assets across major blockchains with high security
                and near-zero latency.
              </div>
            </div>

            {/* Governance */}
            <div className="relative bg-[#191919] border border-[#242424] rounded-xl overflow-hidden">
              <Image
                src="/images/governance-core.svg"
                alt="Governance"
                width={500}
                height={300}
                className="w-full h-auto"
              />
                                                        <div className="absolute top-6 right-5 bg-[#242424] py-1 px-3 rounded-lg text-sm">Governance</div>

              <div className="p-2 pb-4 text-xs text-gray-300">
                Vote on upgrades, new listings, revenue flows, and more.
              </div>
            </div>
            </div>

            {/* Memecoins */}
            <div className="relative bg-[#191919] border border-[#242424] rounded-xl overflow-hidden">
              <Image
                src="/images/memecoins-core.svg"
                alt="Memecoins"
                width={500}
                height={300}
                className="w-full h-auto"
              />
                <div className="absolute top-6 right-5 bg-[#242424] py-1 px-3 rounded-lg text-sm">Memecoins</div>
              <div className="p-2 pb-4 text-xs text-gray-300">
                AI-powered meme trading for degens. <br />
                Snipe top tokens early with real-time signals, social sentiment,
                and our curated Meme Playbook.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
