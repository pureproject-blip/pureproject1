
import React from 'react';
import { Linkedin, Twitter, Instagram } from 'lucide-react';
import Image from 'next/image';

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

const Founder: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
           <div className="md:w-1/2">
            <div className="relative aspect-square max-w-md mx-auto rounded-full overflow-hidden shadow-lg">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/About%20Us%20page%2Fimage.jpg?alt=media&token=5cc84057-4111-44c7-b3de-90af73d9ddbc"
                alt="Portrait of the founder, Ryan Fix"
                data-ai-hint="portrait man"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:w-1/2 md:pr-8 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">About the founder</h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              Ryan Fix is a social entrepreneur and community builder who has pioneered connection-driven movements for over twenty years. His work in social innovation, business incubation, co-working and co-living has consistently centered on enriching human connection and regenerative cultural models. As founder of The Pure Project, Ryan shapes the future of connection as a practice that elevates wellbeing and creates lasting impact. He is guided by the belief that our connection to self, others, and life is the foundation that supports a more harmonious world.
            </p>
            <div className="mt-8 flex justify-center md:justify-start space-x-6">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors">
                  <link.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
