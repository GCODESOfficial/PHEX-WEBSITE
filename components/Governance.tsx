'use client';

import Image from 'next/image';

export default function Governance() {
  return (
    <section id='governance' className="relative max-w-7xl mx-auto w-full md:min-h-screen bg-black text-white flex items-center justify-center px-4 pt-20 pb-16 overflow-hidden">
      {/* Glow Image Behind All */}
           
            <Image
              src="/images/Glow6.svg"
              alt="Phex Glow"
              width={100}
              height={40}
              className="w-[20rem] absolute right-0 hidden md:block"
            />

             <Image
              src="/images/Glow7.svg"
              alt="Phex Glow"
              width={100}
              height={40}
              className="w-[20rem] absolute left-0 hidden md:block"
            />

      {/* Main Content */}
      <div className="relative max-w-7xl w-full flex flex-col items-center">
        {/* Title */}
      
        <h2 className="text-transparent max-w-xs mx-auto bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-3xl font-semibold">
          Governance & DAO
        </h2>
        <p className="text-gray-300 text-sm md:text-base text-center max-w-2xl mb-10">
          Built by the community, for the community. Phex token holders steer the protocol — from feature upgrades to fee models. Propose. Vote. Shape the future of decentralized trading.
        </p>

        {/* Terminal UI Image */}
        <div className="w-full shadow-lg rounded-lg overflow-hidden">
          <Image
            src="/images/Governance.svg"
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