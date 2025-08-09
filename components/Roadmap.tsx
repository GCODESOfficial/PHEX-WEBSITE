"use client";

import Image from "next/image";

export default function Roadmap() {
  return (
    <section id="roadmap" className="w-full text-white py-20  text-center">
      {/* Header */}
      <div className="mb-12">
        <h2 className="max-w-sm mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-4xl md:text-[44px] font-black">
          Roadmap
        </h2>
        <p className="text-white text-base mt-2 max-w-xl mx-auto px-4 md:px-0">
          What’s coming, when — and why it matters for the future of cross-market trading
        </p>
      </div>

        {/* Wave Image */}
        <Image
          src="/images/RoadMap.svg"
          alt="Roadmap wave"
          width={1200}
          height={300}
          className="w-full h-auto relative z-0 hidden md:block"
        />

        <Image
          src="/images/RoadMapMobile.svg"
          alt="Roadmap wave"
          width={1200}
          height={300}
          className="w-full h-auto relative z-0 md:hidden"
        />
   
    </section>
  );
}
