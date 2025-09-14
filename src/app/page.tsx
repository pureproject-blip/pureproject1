import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import Hero from '@/components/landing/Hero';
import Opening from '@/components/landing/Opening';
import Launchpad from '@/components/landing/Launchpad';
import TheFuel from '@/components/landing/TheFuel';
import Invitation from '@/components/landing/Invitation';

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Opening />
        <TheFuel />
        <Launchpad />
        <Invitation />
      </main>
      <Footer />
    </div>
  );
}
