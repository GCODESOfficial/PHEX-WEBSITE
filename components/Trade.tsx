'use client';

import Image from 'next/image';

export default function Trade() {
  return (
    <section className="relative max-w-7xl mx-auto w-full md:min-h-screen bg-black text-white flex items-center justify-center px-4 pt-20 pb-16 overflow-hidden">
     {/* Glow Image Behind All */}
                
                 <Image
                   src="/images/Glow6.svg"
                   alt="Phex Glow"
                   width={100}
                   height={40}
                   className="w-[20rem] absolute right-0 md:block hidden"
                 />
     
                  <Image
                   src="/images/Glow7.svg"
                   alt="Phex Glow"
                   width={100}
                   height={40}
                   className="w-[20rem] absolute left-0 md:block hidden"
                 />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col items-center">
        {/* Title */}
      
        <h2 className="text-transparent max-w-xs mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-3xl font-semibold">
          Trade Memecoins
        </h2>
        <p className="text-gray-300 text-sm md:text-base text-center max-w-2xl mb-10">
Trade your favorite meme coins. Start trading on Phex today and experience the ease, security, and advanced features that elevate your crypto trading journey.        </p>

        {/* Terminal UI Image */}
        <div className="w-full shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/images/Trade.svg"
            alt="Stock and Forex UI"
            width={1400}
            height={800}
            className="md:w-9/12 mx-auto h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}