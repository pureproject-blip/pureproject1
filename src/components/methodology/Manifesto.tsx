
import React from 'react';

const Manifesto: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 text-center bg-primary text-primary-foreground">
      <div className="relative z-20 container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif drop-shadow-lg">The Manifesto</h2>
        <p className="mt-6 text-2xl leading-relaxed drop-shadow-md font-serif italic">
          The Pure Method is not a checklist. It is a way of seeing, feeling, and creating.
        </p>
        <div className="mt-12 text-lg space-y-2 font-light tracking-wide">
          <p>Rooted in human connection.</p>
          <p>Expressed through design, service, and ritual.</p>
          <p>Sustained by culture, systems, and care.</p>
        </div>
        <p className="mt-12 text-xl max-w-3xl mx-auto">
          Together, as an Institute, we carry this forward; shaping a new era of hospitality that celebrates life, nurtures wellbeing, and inspires human flourishing.
        </p>
      </div>
    </section>
  );
};

export default Manifesto;
