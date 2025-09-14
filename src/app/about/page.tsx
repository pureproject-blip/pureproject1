
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import AboutHero from '@/components/about/AboutHero';
import ThePureProject from '@/components/about/ThePureProject';
import BornToConnect from '@/components/about/BornToConnect';
import Founder from '@/components/about/Founder';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <AboutHero />
        <ThePureProject />
        <BornToConnect />
        <Founder />
      </main>
      <Footer />
    </div>
  );
}
