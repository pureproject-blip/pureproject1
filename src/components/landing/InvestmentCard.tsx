import React from 'react';
import type { InvestmentTier } from '@/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={`w-5 h-5 mr-3 flex-shrink-0 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

const InvestmentCard: React.FC<{ tier: InvestmentTier }> = ({ tier }) => {
  const isHighlighted = tier.title.includes('Visionary');

  return (
    <div className={`flex flex-col border rounded-lg p-8 h-full transition-all duration-300 ${isHighlighted ? 'bg-foreground text-white border-foreground scale-105 shadow-2xl' : 'bg-background border-gray-200 shadow-lg'}`}>
      <h3 className={`text-2xl font-bold font-serif ${isHighlighted ? 'text-white' : 'text-foreground'}`}>{tier.title}</h3>
      <div className="mt-2">
        <p className={`text-lg font-semibold ${isHighlighted ? 'text-gray-200' : 'text-foreground/80'}`}>{tier.contribution}</p>
        <p className={`text-md font-semibold ${isHighlighted ? 'text-gray-400' : 'text-foreground/60'}`}>{tier.memberships}</p>
      </div>
      <p className={`mt-4 text-sm font-light flex-grow ${isHighlighted ? 'text-gray-300' : 'text-foreground'}`}>{tier.description}</p>
      
      <Accordion type="single" collapsible className="w-full mt-4">
        <AccordionItem value="item-1" className="border-b-0">
          <AccordionTrigger className={`text-sm font-semibold hover:no-underline ${isHighlighted ? 'text-primary' : 'text-primary'}`}>
            View Full Benefits
          </AccordionTrigger>
          <AccordionContent>
            <ul className="mt-4 space-y-3">
              {tier.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckIcon className={'text-primary'} />
                  <span className={`text-sm font-light ${isHighlighted ? 'text-gray-300' : 'text-foreground'}`}>{benefit}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button 
        asChild
        className={`mt-6 w-full font-semibold py-3 px-6 rounded-full transition-colors duration-300 ${isHighlighted ? 'bg-primary text-primary-foreground hover:opacity-90' : 'bg-foreground text-background hover:bg-opacity-80'}`}
      >
        <Link href={tier.applyLink || '#'}>Apply Now</Link>
      </Button>
    </div>
  );
};

export default InvestmentCard;
