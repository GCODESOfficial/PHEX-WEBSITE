'use client';

import Image from 'next/image';

const fundItems = [
  {
    title: '1. Open Fund',
    description:
      'Discover and invest in curated decentralized funds managed by top-performing traders. Easily browse through open strategies and diversify your assets with just a few clicks.',
    image: '/images/Phexfund/fund.svg',
    alt: 'Ape Mode Swap',
  },
  {
    title: '2. Track Asset Manager',
    description:
      'Follow expert asset managers in real time. Monitor their trades, performance, and strategy — gain insights or mirror portfolios without giving up control of your funds.',
    image: '/images/Phexfund/Track.svg',
    alt: 'Privacy Swap',
  },
  {
    title: '3. PNL Leaderboard',
    description:
      'Explore the top performers across the platform with live Profit & Loss rankings. The leaderboard brings transparency and lets you identify the most consistent and successful managers.',
    image: '/images/Phexfund/PNL.svg',
    alt: 'Multi-Chain Swap',
  },
  {
    title: '4. My Portfolio',
    description:
      'Keep a clear view of all your decentralized investments in one place. Monitor your performance, asset allocation, and historical data — all without compromising ownership.',
    image: '/images/Phexfund/Portfolio.svg',
    alt: 'Bridge',
  },
];

export default function Phexfund() {
  return (
    <section className="relative max-w-7xl mx-auto md:h-[90rem] bg-black text-white py-16 px-6 md:px-32 overflow-hidden">
      {/* Background image behind everything */}
   

      {/* Main content - z-10 ensures it's above the background */}
      <div className="relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-transparent max-w-xs mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] md:text-3xl text-4xl font-semibold">
            PhexFund
          </h2>
          <p className="md:text-base text-gray-300 mt-2 max-w-3xl mx-auto">
            Manage your crypto assets seamlessly with Decentralized Portfolio Management (DPM) — a decentralized way to track, balance, and optimize your portfolio across multiple chains without giving up control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-7">
          {fundItems.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-t from-[#00D985] via-[#00b19906] to-[#00879f04] p-[1px] rounded-2xl overflow-hidden"
            >
              <div className="bg-[#191919] h-full rounded-2xl overflow-hidden">
                <div className="p-2">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={400}
                    height={200}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="p-4.5 pb-8">
                  <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

         <div className="hidden md:block absolute bottom-20 left-0 w-full mx-auto z-0 pointer-events-none">
        <Image
          src="/images/phexpro.svg"
          alt="Phex Background"
          width={1920}
          height={1080}
          className="w-full h-auto object-cover"
        />
      </div>
    </section>
  );
}
