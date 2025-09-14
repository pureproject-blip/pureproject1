
'use client';

import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Confetti from '@/components/effects/Confetti';

const ListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start">
    <CheckCircle className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
    <span>{children}</span>
  </li>
);

export default function PodcastGuestOnboardingPage() {
  return (
    <div className="bg-secondary text-foreground">
      <Confetti />
      <Header />
      <main className="container mx-auto px-4 pt-24 pb-12 sm:pt-32 sm:pb-16">
        <Card className="max-w-4xl mx-auto shadow-lg bg-background">
          <CardHeader className="text-center">
            <h1 className="text-4xl font-bold font-serif text-primary">Podcast Prep Guide</h1>
            <h2 className="text-5xl font-bold font-serif text-foreground mt-2">The Pure Project</h2>
          </CardHeader>
          <CardContent className="space-y-10 pt-6 text-lg font-light leading-relaxed text-foreground/90">
            <div className="text-center">
              <p className="text-2xl font-serif italic">Thank you for saying yes.</p>
              <p className="mt-4">This conversation is part of a living experiment in deep listening, storytelling, and regenerative insight. As a guest on The Pure Project podcast, your voice becomes part of a broader think tank of changemakers co-creating the future.</p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold font-serif text-foreground mb-4 border-b pb-2">What to Expect</h3>
              <ul className="space-y-3">
                <ListItem><strong>Format:</strong> A 60-minute recorded conversation via <a href="https://riverside.fm/" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">Riverside.fm</a></ListItem>
                <ListItem><strong>Tone:</strong> Soul-rooted, thoughtful, unhurried</ListItem>
                <ListItem><strong>Purpose:</strong> To explore your journey, your vision, and the questions you’re holding right now</ListItem>
                <ListItem><strong>Publishing:</strong> Your episode may also be excerpted into clips, articles, and collaboration maps</ListItem>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold font-serif text-foreground mb-4 border-b pb-2">Sample Conversation Prompts</h3>
              <p>You don’t need to prepare anything; we’ll follow what’s alive. Here are some areas we might explore:</p>
              <ul className="space-y-3 mt-4">
                <ListItem>What experiences shaped your worldview or sense of purpose?</ListItem>
                <ListItem>What systems are you reimagining or stewarding?</ListItem>
                <ListItem>What tensions or questions are you holding?</ListItem>
                <ListItem>What kinds of collaboration are you calling in?</ListItem>
              </ul>
              <div className="mt-6 text-center space-y-4">
                <Button asChild variant="link">
                  <Link href="/podcast-conversation-narrative">See the full overview of podcast format and themes here.</Link>
                </Button>
                <Button asChild>
                  <Link href="/podcast-questionnaire">Kindly complete this quick questionnaire to help guide our conversation.</Link>
                </Button>
              </div>
            </div>
            
            <div className="text-center">
                <p className="text-xl font-serif">Let’s record something beautiful together.</p>
                <p className="mt-6">With gratitude,</p>
                <p className="mt-4 text-2xl font-serif text-primary">Ryan Fix</p>
                <p className="text-lg">Founder, The Pure Project</p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
