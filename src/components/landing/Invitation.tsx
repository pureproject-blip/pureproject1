
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Invitation: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">An invitation</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">To transform your vision into reality</h3>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          Our hands-on approach helps members transform vision into reality through effective collaborations designed to generate attractive returns for all involved. As a member, you gain access to the people, capital and resources needed to expand what’s possible.
        </p>
        <Button asChild variant="link" className="mt-4 text-lg text-foreground/80 font-normal">
          <Link href="/membership">Explore memberships<ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
};

export default Invitation;
