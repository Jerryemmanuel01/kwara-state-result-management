import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import PBResultFeatures from '@/components/PBResultFeatures';
import PrincipalMessage from '@/components/PrincipalMessage';
import WhyPBResult from '@/components/WhyPBResult';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <PBResultFeatures />
      <PrincipalMessage />
      <WhyPBResult />
      <CTA />
      <Footer />
    </main>
  );
}
