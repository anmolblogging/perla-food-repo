import Hero from '@/components/Hero' ;
import Nav from '@/components/dnfi/Nav';
import DnfiSections from '@/components/dnfi/DnfiSections';

export default function Home() {
  return (
    <div>
      <Nav/>
      <Hero/>
      <DnfiSections/>
    </div>
  );
}
