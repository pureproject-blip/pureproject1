import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Invitation: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">You belong here</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">The architects of a new culture</h3>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          We are the ones we've been waiting for and now is the time to unite. We are powerful beyond belief and our individual visions become fuel for our collective action.
        </p>
        <div className="mt-10">
           <Button asChild variant="link" className="text-lg text-foreground/80 font-normal">
            <Link href="/membership">Explore memberships <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Invitation;
