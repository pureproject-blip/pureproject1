
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Launchpad: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Our launchpad</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">An Institute for Connection</h3>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          Magic sparks when our brilliance weaves into something extraordinary. Fostering effective collaboration is an art. The Institute trains us to become masterful connectors.
        </p>
        <Button asChild variant="link" className="mt-4 text-lg text-foreground/80 font-normal">
          <Link href="/institute">Learn more about The Institute<ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
};

export default Launchpad;
