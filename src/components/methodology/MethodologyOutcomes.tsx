
import React from 'react';

const OutcomeCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-background p-6 rounded-lg shadow-sm text-center">
    <h4 className="text-2xl font-serif font-semibold text-primary">{title}</h4>
    <p className="mt-3 text-foreground/80">{description}</p>
  </div>
);

const MethodologyOutcomes: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Outcomes</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          A path and a practice with tangible results.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <OutcomeCard
            title="For Individuals"
            description="Greater presence, clarity, and wellbeing."
          />
          <OutcomeCard
            title="For Relationships"
            description="Deeper trust, compassion and authenticity."
          />
          <OutcomeCard
            title="For Communities"
            description="Meaningful collaboration and lasting impact."
          />
        </div>
      </div>
    </section>
  );
};

export default MethodologyOutcomes;
