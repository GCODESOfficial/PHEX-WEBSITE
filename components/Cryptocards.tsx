'use client';

import Image from 'next/image';

export default function Cryptocards() {
  return (
    <section className="relative w-full mx-auto md:max-w-7xl md:h-[50rem]  bg-black text-white justify-center md:px-4 pt-32 pb-16 overflow-hidden">
     
        

      {/* Main Content */}
      <div className="relative md:max-w-7xl w-full flex flex-col items-center">
        {/* Title */}
      
        <h2 className="mb-1 text-transparent max-w-xs mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-3xl font-semibold">
          Buy Crypto with Card
        </h2>
        <h2 className='text-white text-sm md:text-xl text-center mb-1 font-bold'>No tokens? No problem.</h2>
        <p className="text-gray-300 text-sm md:text-lg text-center max-w-lg mb-10 px-4 md:px-0">

Use your bank card to buy crypto directly inside Phex. Fast, secure, and powered by trusted on-ramp providers.        </p>

          {/* Terminal UI Image */}
         <div className="relative w-full flex justify-center">
                <Image
                  src="/images/cryptocard.svg"
                  alt="Tokenomics Chart"
                  width={400}
                  height={400}
                  className="z-10 object-cover md:absolute -top-72 md:w-[60rem] h-96 md:h-auto -mt-44 md:mt-0"
                />
              </div>
      </div>
    </section>
  );
}