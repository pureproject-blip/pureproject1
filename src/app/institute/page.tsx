
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import InstituteHero from '@/components/institute/InstituteHero';
import InstituteIntro from '@/components/institute/InstituteIntro';
import NewCulture from '@/components/institute/NewCulture';
import OurPrograms from '@/components/institute/OurPrograms';
import Invitation from '@/components/homepage/Invitation';

export default function InstitutePage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <InstituteHero />
        <InstituteIntro />
        <NewCulture />
        <OurPrograms />
        <Invitation />
      </main>
      <Footer />
    </div>
  );
}
