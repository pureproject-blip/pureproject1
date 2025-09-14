
import React from 'react';

const FrameworkCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-secondary p-6 rounded-lg shadow-sm text-center">
    <h4 className="text-2xl font-serif font-semibold text-primary">{title}</h4>
    <p className="mt-3 text-foreground/80">{description}</p>
  </div>
);

const MethodologyFramework: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Framework</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          Three interdependent levels that reinforce one another. The deeper we connect with ourselves, the more authentic our relationships become, and the more gracefully we engage with life.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <FrameworkCard
            title="Self Connection"
            description="Practices of clarity, presence, and self-care."
          />
          <FrameworkCard
            title="Relational Connection"
            description="Trust, empathy, and meaningful exchange."
          />
          <FrameworkCard
            title="Life Connection"
            description="Regenerative, purposeful, life-affirming engagement with the world."
          />
        </div>
      </div>
    </section>
  );
};

export default MethodologyFramework;
