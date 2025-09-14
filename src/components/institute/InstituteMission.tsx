
import React from 'react';

const InstituteMission: React.FC = () => {
  return (
    <section data-testid="mission" className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground">Mission & Goals</h2>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          The Institute develops leaders and supports the creation of spaces and experiences that embody authentic connection. Our mission is to foster a culture of connection—where presence and care transform how we live, work, and gather.
        </p>
      </div>
    </section>
  );
};

export default InstituteMission;
