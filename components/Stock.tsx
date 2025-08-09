'use client';

import Image from 'next/image';

export default function Stock() {
  return (
    <section className="relative w-full mx-auto bg-black text-white flex items-center justify-center px-4 md:pt-40 pb-16 ">
    

      {/* Main Content */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Title */}
      <div className='md:absolute flex flex-col justify-center items-center w-full top-20'>
        <h2 className="text-transparent max-w-xs mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] md:text-3xl text-4xl font-semibold">
          Stock & Forex
        </h2>
        <p className="text-gray-300 text-sm md:text-base text-center md:max-w-2xl px-6 md:px-0 mb-10 pt-3">
          Access traditional markets — the crypto way.  Trade tokenized stocks and forex like Apple, Tesla, and EUR/USD 24/7, straight from your wallet — no brokers, no borders.
        </p>
        </div>

        {/* Terminal UI Image */}
        <div className="w-full shadow-lg rounded-lg overflow-hidden hidden md:block">
          <Image
            src="/images/stock.svg"
            alt="Stock and Forex UI"
            width={1400}
            height={800}
            className="w-full mx-auto h-auto object-cover"
            priority
          />
        </div>

        <div className="w-full shadow-lg rounded-lg overflow-hidden md:hidden">
          <Image
            src="/images/stockmobile.svg"
            alt="Stock and Forex UI"
            width={1400}
            height={800}
            className="w-full mx-auto h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}