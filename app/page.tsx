// app/page.tsx
import Cryptocards from '@/components/Cryptocards';
import Dapps from '@/components/dapps';
import Features from '@/components/Features';
import Governance from '@/components/Governance';
import HeroSection from '@/components/HeroSection';
import HowItWorks from '@/components/howitworks';
import Newsletter from '@/components/Newsletter';
import Phexfund from '@/components/Phexfund';
import Roadmap from '@/components/Roadmap';
import Stock from '@/components/Stock';
import Tokenomics from '@/components/Tokenomics';
import Trade from '@/components/Trade';
import Image from 'next/image';


export default function HomePage() {
  return (
    <main className='md:max-w-screen mx-auto overflow-hidden relative'>
        <Image
              src="/images/footerblur.svg"
              alt="Phex Glow"
              width={100}
              height={40}
              className="absolute bottom-0 w-screen mx-auto"
            />
      <HeroSection />
      <div className="relative z-10 bg-black">
  {/* Sections */}
   <div className="relative z-20">
    <HowItWorks />
    <Features />
  </div>
</div>
<Dapps />
<Stock />
<Phexfund />
<Trade />
<Cryptocards />
<Governance />
<Tokenomics />
<div className='bg-black  z-10 pb-32'>
    <div id='roadmap' className='relative'>
    
     <Roadmap />
      </div> 
     <Newsletter />
   
     </div>
    </main>
  );
}
