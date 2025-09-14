
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const RegionalHost: React.FC = () => {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Become a Regional Host</h2>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
          An invitation for visionary partners within Pure Network who already operate wellness properties and are ready to join the movement.
        </p>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/#investment">Join Pure Network</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default RegionalHost;
