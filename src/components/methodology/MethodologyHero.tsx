
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const MethodologyHero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] text-white overflow-hidden">
      <Image 
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Methodology%2Ffile_000000002e9c61fa8529ec0390f6b115.png?alt=media&token=8356cc4b-4015-4ac6-8f9b-55caedeb200d"
        alt="A serene, minimalist setting that reflects clarity and purpose."
        data-ai-hint="serene minimalist"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10"></div>
      <div className="relative z-20 container mx-auto px-6 h-full flex justify-between items-end pb-8">
        <div className="max-w-xl text-left">
          <h1 className="text-3xl font-serif leading-tight drop-shadow-lg whitespace-nowrap">
            <strong className="font-extrabold">The Pure Method</strong>
          </h1>
        </div>
        <div className="text-right space-y-1">
            <p className="text-sm drop-shadow-md font-sans leading-tight">
              A living framework for fostering a culture of connection
            </p>
            <Button asChild variant="link" className="text-white text-sm font-sans drop-shadow-md p-0 h-auto leading-tight">
              <Link href="/membership">
                Explore memberships
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default MethodologyHero;
