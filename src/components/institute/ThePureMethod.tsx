
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';
import { Button } from '../ui/button';

const ThePureMethod: React.FC = () => {
  return (
    <section data-testid="method" className="py-20 sm:py-24 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">The Pure Method</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          The Pure Method is our framework for fostering a culture of connection—translating values into behaviors, standards, and rituals so people feel seen, valued, and at home.
        </p>
        <Accordion type="single" collapsible className="w-full max-w-xl mx-auto mt-6 text-left">
          <AccordionItem value="item-1">
            <AccordionTrigger>Read more</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 font-light text-foreground/80">
                  <p>We draw from design, presence, and care to create sanctuaries of belonging. The Method informs how we train, how we operate, and how we evaluate success—across properties and member-created experiences.</p>
                  <Button asChild variant="link" className="p-0 h-auto text-base font-light">
                    <Link href="/methodology">Discover the Method →</Link>
                  </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default ThePureMethod;
