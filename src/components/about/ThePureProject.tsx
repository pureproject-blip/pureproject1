
'use client';

import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';

const ThePureProject: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">The Pure Project</h2>
        <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
          The Pure Project (an acroymn for Peace, Unity, Resilience & Equality) is a global movement dedicated to fostering a culture of connection; within ourselves, our relationships, and with life itself. Our mission is to reimagine how we live, gather, and create together. Guided by values of authenticity, creativity, and collective care, we align people, planet, and purpose to inspire transformation. For over two decades, our work has helped shape cultural blueprints that have become mainstream sectors; from social entrepreneurship and the advent of business incubators to co-working and co-living. Today, we apply this same pioneering spirit to foster hyper-effective collaborations that transform lives by blending authentic human connection with regenerative practices and design.
        </p>
        <div className="mt-6">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="link" className="text-lg">
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch our short trailer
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

export default ThePureProject;
