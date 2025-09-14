
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const AboutHero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] text-white overflow-hidden">
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/About%20Us%20page%2Ffile_00000000386861f8a4e5b51d47cfbaa9.png?alt=media&token=11471650-991b-4f5b-bf0a-8a7880210e8b"
        alt="A serene and welcoming space that fosters connection."
        data-ai-hint="serene space"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10"></div>
      <div className="relative z-20 container mx-auto px-6 h-full flex justify-between items-end pb-8">
        <div className="max-w-xl text-left">
          <h1 className="text-3xl font-serif leading-tight drop-shadow-lg">
            <strong className="font-extrabold">About Us</strong>
          </h1>
        </div>
        <div className="text-right space-y-1">
            <p className="text-sm drop-shadow-md font-sans leading-tight">
              Fostering a more conscious, connected world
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

export default AboutHero;
