import React from 'react';

const StatItem: React.FC<{ value: string; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <p className="text-4xl md:text-5xl font-bold font-serif text-primary">{value}</p>
    <p className="mt-2 text-sm uppercase tracking-widest text-stone-500 font-light">{label}</p>
  </div>
);

const KeyStats: React.FC = () => {
  return (
    <section id="keystats" className="bg-secondary py-12 sm:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <StatItem value="$750k" label="Funding Goal" />
          <StatItem value="Bali" label="Launch Location" />
          <StatItem value="Global" label="Network Vision" />
        </div>
      </div>
    </section>
  );
};

export default KeyStats;
