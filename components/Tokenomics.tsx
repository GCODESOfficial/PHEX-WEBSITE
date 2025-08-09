"use client";

import Image from "next/image";

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="relative  w-full bg-black text-white md:py-24 px-4 md:px-12 lg:px-24 flex justify-center">
      <div className="relative w-full flex flex-col  items-center justify-between  bg-cover bg-center rounded-xl overflow-hidden p-10 md:p-16">
        {/* Doughnut Image */}
        <div className="relative md:w-full h-[10rem] md:h-[26rem] w-[100rem] flex justify-center">
          <Image
            src="/images/doughnut.svg"
            alt="Tokenomics Chart"
            width={400}
            height={400}
            className="z-10 object-cover md:w-[70rem] absolute top-0"
          />
        </div>

        {/* Tokenomics Info */}
        <div className="relative z-20 w-full md:w-3/6  md:mt-0 md:pl-16">
          <h2 className="text-center text-transparent bg-clip-text bg-gradient-to-r from-[#00D985] via-[#00B199] to-[#00869F] text-4xl md:text-5xl font-black mb-2">
            Tokenomics
          </h2>
          <p className="text-center text-base text-white mb-8 md:px-0">
            Token vesting schedules will be transparent and enforced via smart contracts to ensure long-term commitment.
          </p>

          <ul className="space-y-4">
            <li className="md:flex items-center md:gap-20 bg-[#00D985]/20 py-1 rounded-xl hidden">
              <div className="flex items-center space-x-3 w-60">
                <span className="inline-block w-3.5 h-7 rounded-full bg-[#067047]" />
                <span className="text-[#B1B1B1] font-semibold pl-5">Locked Liquidity Pool</span>
              </div>
              <span className="text-[#B1B1B1] text-sm font-semibold">60%</span>
            </li>

 <li className="flex items-center md:gap-14 bg-[#00D985]/20 py-1 rounded-xl md:hidden">
              <div className="flex items-center space-x-3">
                <span className="inline-block w-3.5 h-8 rounded-full bg-[#067047]" />
                <div className="grid">
                <span className="text-[#B1B1B1] font-semibold">Locked Liquidity Pool</span>
                <span className="text-[#B1B1B1] text-sm font-semibold">60%</span>
                </div>
              </div>
              
            </li>

            <li className="md:flex items-center gap-20 bg-[#00D985]/20 py-1 rounded-xl hidden">
              <div className="flex items-center space-x-3 w-60">
                <span className="inline-block w-3.5 h-7 rounded-full bg-[#09A63A]" />
                <span className="text-[#B1B1B1] font-semibold pl-5">Team & Advisors</span>
              </div>
              <span className="text-[#B1B1B1] text-sm font-semibold">15%</span>
            </li>


                <li className="flex items-center gap-14 bg-[#00D985]/20 py-1 rounded-xl md:hidden">
              <div className="flex items-center space-x-3">
                <span className="inline-block w-3.5 h-8 rounded-full bg-[#09A63A]" />
                <div className="grid">
                <span className="text-[#B1B1B1] font-semibold">Team & Advisors</span>
                 <span className="text-[#B1B1B1] text-sm font-semibold">15%</span>
                 </div>
              </div>
             
            </li>



            <li className="md:flex items-center gap-20 bg-[#00D985]/20 py-1 rounded-xl hidden ">
              <div className="flex items-center space-x-3 w-60">
                <span className="inline-block w-3.5 h-7 rounded-full bg-[#0EE893]" />
                <span className="text-[#B1B1B1] font-semibold pl-5">Strategic Partnerships</span>
              </div>
              <span className="text-[#B1B1B1] text-sm font-semibold">20%</span>
            </li>



<li className="flex items-center gap-14 bg-[#00D985]/20 py-1 rounded-xl md:hidden">
              <div className="flex items-center space-x-3 w-52">
                <span className="inline-block w-3.5 h-8 rounded-full bg-[#0EE893]" />
                <div className="grid">
                <span className="text-[#B1B1B1] font-semibold">Strategic Partnerships</span>
                <span className="text-[#B1B1B1] text-sm font-semibold">20%</span>
                </div>
              </div>
              
            </li>



            <li className="md:flex items-center gap-20 bg-[#00D985]/20 py-1 rounded-xl hidden">
              <div className="flex items-center space-x-3 w-60">
                <span className="inline-block w-3.5 h-7 rounded-full bg-[#A4F9D8]" />
                <span className="text-[#B1B1B1] font-semibold pl-5">Treasury & Reserve</span>
              </div>
              <span className="text-[#B1B1B1] text-sm font-semibold">5%</span>
            </li>


     <li className="flex items-center gap-14 bg-[#00D985]/20 py-1 rounded-xl md:hidden">
              <div className="flex items-center space-x-3 w-52">
                <span className="inline-block w-3.5 h-8 rounded-full bg-[#A4F9D8]" />
                <div className="grid">
                <span className="text-[#B1B1B1] font-semibold">Treasury & Reserve</span>
                  <span className="text-[#B1B1B1] text-sm font-semibold">5%</span>
                  </div>
              </div>
            
            </li>


            
          </ul>
        </div>
      </div>
    </section>
  );
}
