
import React from 'react';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const PureHouseOperator: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-12 lg:gap-20">
        <div className="md:w-1/2">
          <div className="relative w-full aspect-video rounded-lg shadow-2xl mx-auto overflow-hidden">
            <Image 
              src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Institute%2F1756888670171.jpg?alt=media&token=4c449e9f-088d-42c8-9dd0-a6c659dd8e0a"
              alt="A beautifully designed hotel lobby reflecting unique brand identity with consistent quality."
              data-ai-hint="hotel lobby"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="md:w-1/2 text-left">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Pure House: The Operator</h2>
          <p className="mt-6 text-foreground font-light leading-relaxed">
            Pure House is the operating company that manages network properties, acting as both the operational arm and a hospitality brand that ensures every property aligns with The Pure Project mission.
          </p>
          <Accordion type="single" collapsible className="w-full mt-2">
            <AccordionItem value="item-1">
              <AccordionTrigger>Learn More</AccordionTrigger>
              <AccordionContent>
                <p className="font-light text-foreground/90">
                  While each property retains its own unique brand identity, guests will increasingly come to recognize the consistent quality and spirit of properties operated by Pure House—a growing global network of destinations powered by purposeful hospitality.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default PureHouseOperator;
