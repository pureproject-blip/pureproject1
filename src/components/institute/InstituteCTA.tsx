
import React from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const InstituteCTA: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <p className="text-lg text-foreground/80 leading-relaxed max-w-3xl mx-auto">
          The Institute is your launchpad: a place to learn, grow, and co-create a culture of connection that turns ideas into reality.
        </p>
        <Button asChild variant="link" className="mt-4 p-0 h-auto font-normal text-base text-foreground/80">
          <Link href="/membership">Explore membership<ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
};

export default InstituteCTA;
