
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const CTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-secondary">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Become a Lifetime Member</h2>
        <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
          Join the circle of visionaries and experience the benefits of belonging to the Pure Network.
        </p>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href="/membership">Apply Now</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
