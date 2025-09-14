
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import MethodologyHero from '@/components/methodology/MethodologyHero';
import MethodologyEssence from '@/components/methodology/MethodologyEssence';
import MethodologyPrinciples from '@/components/methodology/MethodologyPrinciples';
import MethodologyFramework from '@/components/methodology/MethodologyFramework';
import MethodologyOutcomes from '@/components/methodology/MethodologyOutcomes';
import Invitation from '@/components/homepage/Invitation';

export default function MethodologyPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <MethodologyHero />
        <MethodologyEssence />
        <MethodologyPrinciples />
        <MethodologyFramework />
        <MethodologyOutcomes />
        <Invitation />
      </main>
      <Footer />
    </div>
  );
}
