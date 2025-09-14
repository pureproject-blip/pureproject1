
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const InstituteHero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] text-white overflow-hidden">
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Institute%2Ffile_00000000067861f6b8a62875b60944b6.png?alt=media&token=11d66116-4c70-4e37-bf27-ef931dba4446"
        alt="A serene, inspiring space for connection and learning."
        data-ai-hint="serene learning space"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10"></div>
      <div className="relative z-20 container mx-auto px-6 h-full flex justify-between items-end pb-8">
        <div className="max-w-xl text-left">
          <h1 className="text-3xl font-serif leading-tight drop-shadow-lg">
            <strong className="font-extrabold">The Institute</strong>
          </h1>
        </div>
        <div className="text-right space-y-1">
            <p className="text-sm drop-shadow-md font-sans leading-tight">
              For the architects of a new culture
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

export default InstituteHero;
