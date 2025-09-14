
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const MembershipHero: React.FC = () => {
  return (
    <section className="relative h-[60vh] min-h-[500px] text-white overflow-hidden">
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Membership%2Ffile_000000005fb461fab71ec4903eb34101.png?alt=media&token=6e2144b9-8067-4be0-8525-5b7ccf972e9d"
        alt="A serene and inviting space, symbolizing membership and belonging."
        data-ai-hint="serene space belonging"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10"></div>
      <div className="relative z-20 container mx-auto px-6 h-full flex justify-between items-end pb-8">
        <div className="max-w-xl text-left">
          <h1 className="text-3xl font-serif leading-tight drop-shadow-lg">
            <strong className="font-extrabold">Membership</strong>
          </h1>
        </div>
        <div className="text-right space-y-1">
            <p className="text-sm drop-shadow-md font-sans leading-tight">
              Your gateway to The Network and The Institute
            </p>
            <Button asChild variant="link" className="text-white text-sm font-sans drop-shadow-md p-0 h-auto leading-tight">
              <Link href="/about">
                Learn more about us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default MembershipHero;
