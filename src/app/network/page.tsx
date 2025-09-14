
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import NetworkHero from '@/components/network/NetworkHero';
import NetworkIntro from '@/components/network/NetworkIntro';
import WhyTheNetworkMatters from '@/components/network/WhyTheNetworkMatters';
import MemberCategories from '@/components/network/MemberCategories';
import Invitation from '@/components/homepage/Invitation';

export default function NetworkPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <NetworkHero />
        <NetworkIntro />
        <WhyTheNetworkMatters />
        <MemberCategories />
        <Invitation />
      </main>
      <Footer />
    </div>
  );
}
