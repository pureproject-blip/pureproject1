
import React from 'react';
import Image from 'next/image';

const FounderMessageHero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <Image
        src="https://picsum.photos/1200/800"
        alt="A thoughtful and inspiring setting, representing vision and authenticity."
        data-ai-hint="inspiring authentic"
        fill
        className="object-cover"
        priority
      />
      <div className="relative z-20 px-6 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight drop-shadow-lg">
          A message from the founder
        </h1>
        <p className="mt-6 text-xl md:text-2xl max-w-2xl mx-auto drop-shadow-md font-sans">
          Why we began, and where we’re going.
        </p>
      </div>
    </section>
  );
};

export default FounderMessageHero;
