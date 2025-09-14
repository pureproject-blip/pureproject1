
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const BodySection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <AccordionItem value={title.replace(/\s+/g, '-').toLowerCase()}>
    <AccordionTrigger className="text-2xl font-serif font-semibold text-foreground hover:no-underline">
      {title}
    </AccordionTrigger>
    <AccordionContent>
      <p className="font-light text-foreground/80 leading-relaxed text-lg">
        {content}
      </p>
    </AccordionContent>
  </AccordionItem>
);

const FounderMessageBody: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <Accordion type="single" collapsible className="w-full space-y-4">
          <BodySection
            title="The challenge we face"
            content="Despite unprecedented connectivity, humanity is experiencing an epidemic of loneliness. Our culture is eroding, and with it, our mental health and sense of belonging. I have felt this deeply — and I know I’m not alone."
          />
          <BodySection
            title="The vision we carry"
            content="The Pure Project exists to foster a culture of connection: within ourselves, in our relationships, and with life itself. The institute and the network are the practical tools that bring this vision to life, creating spaces, systems, and practices that restore meaning, trust, and joy."
          />
          <BodySection
            title="Why now"
            content="We are living through a turning point. The mainstreaming of personal development and the boom in wellness experiences show a collective desire for more. I believe this is our moment — to move from aspiration to action, from disconnection to wholeness, and to lead the emergence of a new culture."
          />
          <BodySection
            title="An invitation"
            content="If this resonates, I invite you to join us. Membership is more than access — it is a commitment to co-creating a future rooted in connection, compassion, and care."
          />
        </Accordion>
        <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-base text-foreground/80 font-normal">
                <Link href="/membership">Explore Membership <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default FounderMessageBody;
