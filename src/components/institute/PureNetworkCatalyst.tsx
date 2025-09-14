
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const PureNetworkCatalyst: React.FC = () => {
  return (
    <section data-testid="network" className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">Pure Network: The Catalyst</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          The Institute comes alive through the Network—a circle where creators, investors, and spaces align to bring visions to life.
        </p>
        <Accordion type="single" collapsible className="w-full max-w-xl mx-auto mt-6 text-left">
          <AccordionItem value="item-1">
            <AccordionTrigger>Who joins the Network?</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 font-light text-foreground/80">
                <ul className="list-disc list-inside space-y-2">
                  <li>Creators (hospitality artists, experts, community catalysts).</li>
                  <li>Spaces (aligned property owners/operators).</li>
                  <li>Investors and Influencers with shared values.</li>
                </ul>
                <Button asChild variant="link" className="p-0 h-auto text-base font-light">
                  <Link href="/network">Meet the Network →</Link>
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default PureNetworkCatalyst;
