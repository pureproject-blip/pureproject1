
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from 'next/link';

const BaliLaunchpad: React.FC = () => {
  return (
    <section data-testid="bali" className="py-20 sm:py-24 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">Why Bali, Why Now?</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          Our first home is Bali—rooted in Tri Hita Karana (harmony of people, spirit, and nature) and globally recognized for wellness and cultural hospitality.
        </p>
        <Accordion type="single" collapsible className="w-full max-w-xl mx-auto mt-6 text-left">
          <AccordionItem value="item-1">
            <AccordionTrigger>Read more</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 font-light text-foreground/80">
                  <p>Bali is both symbolic and strategic: a living context where connection-centered practices are part of daily life. From here we learn, prototype, and share outward to regional hubs.</p>
                  <Link href="/methodology" className="text-primary underline hover:text-primary/80">Explore our approach →</Link>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
};

export default BaliLaunchpad;
