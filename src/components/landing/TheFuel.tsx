
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const TheFuel: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">You belong here</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">Your energy is the fuel</h3>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          Your vision, your passion, commitment and unique abilities unlock incredible opportunities. Join us in nurturing a highly-curated network of visionary leaders collaborating to transform vision into reality; creating effective outcomes that save time, money and energy.
        </p>
        <Button asChild variant="link" className="mt-4 text-lg text-foreground/80 font-normal">
          <Link href="/network">Learn more about The Network<ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
};

export default TheFuel;
