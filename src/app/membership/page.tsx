
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import MembershipHero from '@/components/membership/MembershipHero';
import MembershipTiers from '@/components/membership/MembershipTiers';
import EarlyMemberGuarantees from '@/components/membership/EarlyMemberGuarantees';

export default function MembershipPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <MembershipHero />
        <MembershipTiers />
        <EarlyMemberGuarantees />
      </main>
      <Footer />
    </div>
  );
}
