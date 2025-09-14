
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';
import { Button } from '../ui/button';

const Training: React.FC = () => {
  return (
    <section data-testid="training" id="training" className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">Training (Art of Hosting)</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          We train leaders in the art of hosting, rooted in authentic human connection.
        </p>
        <Accordion type="single" collapsible className="w-full max-w-xl mx-auto mt-6 text-left">
          <AccordionItem value="item-1">
            <AccordionTrigger>What does training include?</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 font-light text-foreground/80">
                <ul className="list-disc list-inside space-y-2">
                  <li>Certification in the Pure Method (presence, sensory hospitality, connection journeys).</li>
                  <li>Practice-based learning in small cohorts with live facilitation.</li>
                  <li>Pathways into leadership roles across network properties and programs.</li>
                </ul>
                <Button asChild variant="link" className="p-0 h-auto text-base font-light">
                  <Link href="/institute#training">Learn more →</Link>
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default Training;
