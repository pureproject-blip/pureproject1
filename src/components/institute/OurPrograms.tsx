
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const ProgramItem: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="bg-secondary p-6 rounded-lg shadow-sm">
    <h4 className="text-xl font-serif font-semibold text-primary">{title}</h4>
    <p className="mt-2 text-foreground/80 font-light">{description}</p>
  </div>
);

const OurPrograms: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Our programs</h2>
        <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">From presence to practice</h3>
        <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
          The Institute is where practice becomes transformation. It offers training programs that meet members where they are, either online, in Bali, and within their own communities. Inspired by the Balinese philosophy of Tri Hita Karana, harmony between people, spirit, and nature, The Institute grounds its work in timeless wisdom. Each program supports different member categories: creators, experts, investors, influencers, venue leadership, and explorers.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <ProgramItem
            title="Fostering a culture of connection"
            description="A foundational program that helps members embody presence, deepen relationships, and live with greater clarity and ease."
          />
          <ProgramItem
            title="Becoming an expert facilitator"
            description="A specialized track for members to develop the qualities and skills to host impactful conversations and experiences where people feel truly seen and heard; leading to outcomes where all benefit."
          />
          <ProgramItem
            title="Mastering the art of the deal"
            description="An advanced program for members who want to master the qualities, behaviors and skills to negotiate and structure elegant, mutually beneficial agreements where all parties thrive."
          />
        </div>
        <Button asChild variant="link" className="mt-12 p-0 h-auto font-normal text-base text-foreground/80">
            <Link href="/methodology">Learn more about our methodology<ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
};

export default OurPrograms;
