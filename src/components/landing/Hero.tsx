
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { generateHeroContent } from '@/ai/flows/generate-hero-content';

const Hero: React.FC = () => {
  const [heroContent, setHeroContent] = useState({
    title: 'A New Era of Hospitality',
    tagline:
      'The Pure Network is a global community of members who believe in the power of hospitality to create a better world. We are a network of people, places, and projects that are committed to creating a more sustainable, equitable, and regenerative future.',
  });

  useEffect(() => {
    async function fetchHeroContent() {
      try {
        const content = await generateHeroContent({
          trendData: 'personalized wellness, sustainable travel, authentic experiences',
        });
        setHeroContent(content);
      } catch (error) {
        console.error('Error generating hero content:', error);
      }
    }
    // fetchHeroContent(); // Temporarily disabled to avoid unnecessary API calls on load
  }, []);

  return (
    <div className="relative h-screen">
      <Image
        src="/images/hero-bg.jpg"
        alt="Background"
        fill
        className="object-cover"
        quality={100}
        priority
      />
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">{heroContent.title}</h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl">{heroContent.tagline}</p>
      </div>
    </div>
  );
};

export default Hero;
