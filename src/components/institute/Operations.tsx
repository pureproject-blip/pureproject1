
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';
import { Button } from '../ui/button';

const Operations: React.FC = () => {
  return (
    <section data-testid="operations" id="operations" className="py-20 sm:py-24 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">Operations</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          Practical support that powers network properties and member-created experiences.
        </p>
        <Accordion type="single" collapsible className="w-full max-w-xl mx-auto mt-6 text-left">
          <AccordionItem value="item-1">
            <AccordionTrigger>What does support look like?</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 font-light text-foreground/80">
                <ul className="list-disc list-inside space-y-2">
                  <li>Talent pipeline: sourcing certified graduates from the Institute for on-the-ground roles.</li>
                  <li>Systems & tools: operational frameworks that embed the Pure Method in daily practice.</li>
                  <li>Team coordination: assembling and guiding on-site teams to ensure seamless delivery.</li>
                </ul>
                <Button asChild variant="link" className="p-0 h-auto text-base font-light">
                  <Link href="/institute#operations">Learn more →</Link>
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default Operations;
