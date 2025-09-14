
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const BornToConnect: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/About%20Us%20page%2FIMG_20180427_200456.jpg?alt=media&token=4419f710-76c3-47d6-824a-6693b537df5d"
                alt="A collection of books, symbolizing knowledge and connection."
                data-ai-hint="books knowledge"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:w-1/2 md:pl-8 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">Born To Connect</h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              A philosophy and framework exploring how human connection is the foundation of personal and collective wellbeing. Its insights form the basis of The Institute’s guiding practice: a methodology for fostering a culture of connection within ourselves, our relationships, and with life itself.
            </p>
            <div className="mt-4 flex flex-col items-center md:items-start space-y-0">
              <Button asChild variant="link" className="text-lg text-foreground/80 font-normal px-0">
                <Link href="/download-book">Download a Free Copy<ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="link" className="text-lg text-foreground/80 font-normal px-0">
                <Link href="/methodology">Learn More About the Methodology<ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BornToConnect;
