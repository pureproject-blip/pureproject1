
'use client';

import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';

const Opening: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">We are the ones</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">And now is our moment to rise</h3>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
          In a world drowning in hyper-connection, what truly matters gets lost in the noise. As innovators, we have the unique ability to sense the pulse of humanity. That's how we become architects of a new culture. To be effective, we must unite and effectively collaborate to create solutions the world needs most. <strong className="font-semibold text-foreground">Your energy is the fuel for this new culture.</strong>
        </p>
        <div className="mt-6">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="link" className="text-lg">
                <PlayCircle className="mr-2 h-5 w-5" />
                A personal invitation from the founder
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl p-0">
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/edCW4yPc_g0?autoplay=1"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default Opening;
