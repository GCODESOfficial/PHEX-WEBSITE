"use client";

import Image from "next/image";

export default function Team() {
  return (
    <section className="w-full bg-black text-white pt-10 md:pb-52 pb-32 font-sans relative overflow-hidden">
      {/* Background World Image */}

      <Image
        src="/images/footerblur.svg"
        alt="Phex Glow"
        width={100}
        height={40}
        className="absolute bottom-0 w-screen mx-auto"
      />

      <div className="md:h-screen h-[24rem] relative">
        <Image
          src="/images/world.svg"
          alt="World Background"
          width={1920}
          height={1080}
          className=" top-0 left-0 w-full h-[25rem] md:h-full object-cover md:object-contain pointer-events-none z-0"
        />

        {/* Glow Image */}
        <div className="absolute bottom-0 w-full  z-10 flex justify-center">
          <Image
            src="/images/Teamglow.svg"
            alt="Glow"
            width={800}
            height={100}
            className="w-auto h-auto"
          />
        </div>
      </div>

      {/* Section Title */}
      <div className="text-center absolute md:top-52 top-40 left-1/2 -translate-x-1/2 z-10 w-full">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Meet the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F]">
            Minds
          </span>
          <br />
          Behind the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F]">
            Mission
          </span>
        </h2>
        <p className="text-[#B1B1B1] text-sm md:text-lg px-14 md:px-0">
          Meet the passionate builders and bold thinkers driving the future of
          DeFi —<br className="hidden md:block" />
          with transparency, creativity, and purpose.
        </p>
      </div>

      <div className="bg-gradient-to-b from-[#00D985] via-[#00B199] to-[#00869F] p-[0.5px] rounded-xl md:max-w-5xl mx-8 -mt-7 h-full md:mx-auto ">
        {/* Profile Card */}
        <div className=" rounded-xl bg-[#0D0D0D] p-10 flex flex-col md:flex-row md:gap-28 gap-14 md:items-start items-center h-full relative z-10">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <Image
              src="/images/founder.svg"
              alt="Green_phex"
              width={180}
              height={180}
              className="w-60 h-60"
            />

            <div className="mt-12 hidden md:block">
              <h1 className="text-[#B1B1B1] text-lg text-center md:text-left">Get in touch</h1>
              {/* Social Links */}
              <div className="flex gap-3 mt-4">
               <div className="flex gap-3 mt-4">
  <a
    href="https://t.me/Green_phex" // ✅ Correct Telegram link format
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Telegram"
  >
    <Image
      src="/images/socials/Telegram.svg"
      alt="Telegram"
      width={35}
      height={35}
    />
  </a>

  <a
    href="https://x.com/Green_phex" // ✅ Correct Twitter/X link format
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
  >
    <Image
      src="/images/socials/X.svg"
      alt="Twitter"
      width={35}
      height={35}
    />
  </a>
</div>

              </div>
            </div>
          </div>
          {/* Text Content */}
          <div>
            <h3 className="text-center md:text-left text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] md:text-[40px] text-4xl font-bold w-72">
              Green_phex
            </h3>
            <p className="md:text-2xl text-lg text-center md:text-left font-semibold text-white mb-8">
              Founder & Protocol Lead
            </p>

            <p className="text-base text-[#B1B1B1] text-center md:text-left  mb-6">
              Green is a seasoned entrepreneur with over a decade of experience
              and five years in Web3. He’s played key roles in top blockchain
              ecosystems like Sweat Economy, Ferrum Network, Polygon, and Telos.
            </p>

            <p className="text-base text-[#B1B1B1] text-center md:text-left  mb-6">
              From community management to leading outsourced marketing and
              technical development for global projects, Green has a track
              record of execution, innovation, and ecosystem insight.
            </p>

            <p className="text-base text-[#B1B1B1] text-center md:text-left  mb-8">
              At Phex, he’s building a trading protocol for the next decade —
              one that connects chains, compresses speed, and gives power back
              to users.
            </p>

            <p className="text-[#20E070] text-center md:text-left text-sm font-medium">
              “Phex is about making markets borderless. Fast, private, and
              insanely simple.”
            </p>
          </div>

          <div className=" md:hidden">
            <h1 className="text-[#B1B1B1] text-lg">Get in touch</h1>
            {/* Social Links */}
            <div className="flex gap-3 mt-4">
              <div className="flex gap-3 mt-4">
  <a
    href="https://t.me/Green_phex" // ✅ Correct Telegram link format
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Telegram"
  >
    <Image
      src="/images/socials/Telegram.svg"
      alt="Telegram"
      width={35}
      height={35}
    />
  </a>

  <a
    href="https://x.com/Green_phex" // ✅ Correct Twitter/X link format
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
  >
    <Image
      src="/images/socials/X.svg"
      alt="Twitter"
      width={35}
      height={35}
    />
  </a>
</div>

            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <p className="text-center text-[#B1B1B1] md:text-lg mt-12 px-8 text-base relative z-10">
        and a powerful team of designers, developers, advisors, and KOLs backing
        the mission.
      </p>
    </section>
  );
}
