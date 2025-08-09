"use client";

import Image from "next/image";

export default function Newsletter() {
  return (
    <section id="newsletter" className="relative w-full text-white py-44 px-4 md:px-12 lg:px-24 flex justify-center z-0">
          {/* Floating Dot
        <div className="absolute -top-6 -right-6">
          <div className="bg-gradient-to-r from-[#009F63] via-[#00B199] to-[#00869F] rounded-full h-14 w-14 " />
        </div> */}
      <div className="relative w-full max-w-4xl h-72 flex flex-col justify-center border border-[#00B199] rounded-xl overflow-hidden z-10">
        {/* Background Image */}
        <Image
          src="/images/grid.svg"
          alt="Newsletter Background"
          fill
          className="object-cover z-0 border border-[#03B3AE] rounded-xl"
        />

      

        {/* Content Overlay */}
        <div className="relative z-20 p-10 md:px-20">
          <h2 className="text-white md:text-2xl text-3xl font-semibold mb-2 text-center md:text-left">Newsletter</h2>
          <p className="text-base text-white mb-6 text-center md:text-left">
            Subscribe to Phex newsletter to stay on the loop
          </p>

          <form className="md:flex md:w-full max-full md:space-x-5">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="flex-grow font-semibold px-4 py-2 w-60 mb-6 md:w-full rounded-md border border-white text-white placeholder:text-[#8F8F8F] placeholder:font-semibold focus:outline-none"
            />
            <button
              type="submit"
              className="md:px-6 py-2 w-60 rounded-md bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-white text-sm font-semibold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}