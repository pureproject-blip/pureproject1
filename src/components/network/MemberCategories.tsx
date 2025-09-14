
import React from 'react';
import { Leaf } from 'lucide-react';

const MemberCategories: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Where collaboration becomes creation</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">A balanced ecosystem</h3>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          By design, our members thrive within The Network because they are hand-curated to ensure each one adds essential value to the whole.
        </p>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            <li className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg font-serif text-primary">Creators</h4>
              <p className="mt-2 text-foreground/80 font-light">Visionaries, innovators, and builders bringing new projects and experiences to life.</p>
            </li>
            <li className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg font-serif text-primary">Experts</h4>
              <p className="mt-2 text-foreground/80 font-light">Respected key opinion leaders, system architects and disruptive entrepreneurs shaping standards and providing specialized knowledge and skills.</p>
            </li>
            <li className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg font-serif text-primary">Partners</h4>
              <p className="mt-2 text-foreground/80 font-light">Aligned investors, values-driven property owners and innovative organizations achoring real-world value.</p>
            </li>
            <li className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg font-serif text-primary">Influencers</h4>
              <p className="mt-2 text-foreground/80 font-light">Respected cutural voices and storytellers amplifying messages to wider audiences.</p>
            </li>
            <li className="bg-secondary/50 p-6 rounded-lg">
              <h4 className="font-semibold text-lg font-serif text-primary">Explorers</h4>
              <p className="mt-2 text-foreground/80 font-light">Individuals seeking inspiration and growth, who provide momentum for the network’s culture.</p>
            </li>
        </ul>
      </div>
    </section>
  );
};

export default MemberCategories;
