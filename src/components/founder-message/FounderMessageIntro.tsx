
import React from 'react';

const FounderMessageIntro: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed italic">
          The Pure Project was born from a simple but urgent realization: in a hyper-connected world, people feel more disconnected than ever. This project is my life’s work to change that.
        </p>
      </div>
    </section>
  );
};

export default FounderMessageIntro;
