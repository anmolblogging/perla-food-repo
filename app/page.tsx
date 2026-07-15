import Hero from '@/components/Hero' ;
import Products from '@/components/Products' ;
import Nav from '@/components/dnfi/Nav';
import Ticker from '@/components/dnfi/sections/Ticker';
import ExploreRange from '@/components/dnfi/sections/ExploreRange';
import Heritage from '@/components/dnfi/sections/Heritage';
import BadgeStrip from '@/components/dnfi/sections/BadgeStrip';
import Manufacturing from '@/components/dnfi/sections/Manufacturing';
import QualityAssurance from '@/components/dnfi/sections/QualityAssurance';
import Innovation from '@/components/dnfi/sections/Innovation';
import Contact from '@/components/dnfi/sections/Contact';
import Footer from '@/components/dnfi/sections/Footer';

export default function Home() {
  return (
    <div>
      {/* Fixed header stack: announcement ticker pinned above the nav, both
          overlaying the full-height hero. */}
      <div className="fixed inset-x-0 top-0 z-50">
        <Ticker />
        <Nav />
      </div>
      <Hero/>
      <Products />
      <ExploreRange />
      <Heritage />
      <BadgeStrip />
      <Manufacturing />
      <QualityAssurance />
      <Innovation />
      <Contact />
      <Footer />
    </div>
  );
}

