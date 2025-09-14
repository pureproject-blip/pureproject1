
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const guarantees = [
  {
    title: "Pause Protection",
    description: "Pause your membership for up to 2 months each year without losing your status or pricing."
  },
  {
    title: "Minimum Value Guarantee",
    description: "Cancel anytime if you don’t see value, or receive bonus credits and tailored introductions to make it right."
  },
  {
    title: "Network Effect Guarantee",
    description: "As the Network grows, your opportunities multiply — but your rate stays the same."
  },
  {
    title: "Locked-In Pricing",
    description: "The lowest rates ever offered, reserved for early members only."
  }
];

const GuaranteeItem: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-background p-6 rounded-lg shadow-sm">
    <div className="flex items-center">
      <ShieldCheck className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
      <h4 className="text-xl font-serif font-semibold text-foreground">{title}</h4>
    </div>
    <p className="mt-2 text-foreground/80 font-light pl-9">{description}</p>
  </div>
);

const EarlyMemberGuarantees: React.FC = () => {
  return (
    <section id="guarantees" className="bg-secondary py-12 sm:py-16">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Early Member Guarantees</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {guarantees.map((guarantee) => (
            <GuaranteeItem key={guarantee.title} {...guarantee} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EarlyMemberGuarantees;
