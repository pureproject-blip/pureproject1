
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import FounderMessageHero from '@/components/founder-message/FounderMessageHero';
import FounderMessageIntro from '@/components/founder-message/FounderMessageIntro';
import FounderMessageBody from '@/components/founder-message/FounderMessageBody';
import FounderMessageClosing from '@/components/founder-message/FounderMessageClosing';

export default function FounderMessagePage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <FounderMessageHero />
        <FounderMessageIntro />
        <FounderMessageBody />
        <FounderMessageClosing />
      </main>
      <Footer />
    </div>
  );
}
