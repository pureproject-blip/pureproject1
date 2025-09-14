
import React from 'react';

const PrincipleCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-background p-6 rounded-lg shadow-sm text-center">
    <h4 className="text-2xl font-serif font-semibold text-primary">{title}</h4>
    <p className="mt-3 text-foreground/80">{description}</p>
  </div>
);

const MethodologyPrinciples: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Methodology</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          A practical approach to cultivating connection in our lives that balances structure and adaptability as a guiding compass, not a fixed map.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <PrincipleCard
            title="Begin Within"
            description="Cultivate self-awareness, clarity, and compassion."
          />
          <PrincipleCard
            title="Extend to Relationships"
            description="Deepen presence, listening, and trust."
          />
          <PrincipleCard
            title="Expand to Life"
            description="Align daily action with natural rhythms and higher purpose."
          />
        </div>
      </div>
    </section>
  );
};

export default MethodologyPrinciples;
