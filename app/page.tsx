import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { LocalPartner } from '@/components/sections/LocalPartner';
import { ProblemsSection } from '@/components/sections/ProblemsSection';
import { QuickSetup } from '@/components/sections/QuickSetup';
import { ResultsSection } from '@/components/sections/ResultsSection';
import { TickerBar } from '@/components/sections/TickerBar';
import { WhatWeDo } from '@/components/sections/WhatWeDo';
import { WhatWeOffer } from '@/components/sections/WhatWeOffer';
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TickerBar />
        <ProblemsSection />
        <ResultsSection />
        <WhatWeDo />
        <WhatWeOffer />
        <QuickSetup />
        <LocalPartner />
      </main>
      <Footer />
    </>
  );
}
