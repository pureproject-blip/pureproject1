
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Clock, Mic, Target, Zap } from 'lucide-react';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-2xl font-bold font-serif text-foreground mt-8 mb-4 border-b pb-2">{children}</h3>
);

const ListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start">
    <Zap className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
    <span>{children}</span>
  </li>
);

export default function PodcastNarrativePage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-24 sm:py-32">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold font-serif text-primary">Podcast Conversation Narrative</CardTitle>
            <p className="text-2xl font-serif text-foreground/80 mt-2">&ldquo;The Hero’s Journey of a System Shaper&rdquo;</p>
          </CardHeader>
          <CardContent className="space-y-8 pt-6 text-lg font-light leading-relaxed text-foreground/90">
            
            <div>
                <p className="text-center text-lg flex items-center justify-center gap-4"><Clock className="h-5 w-5" /> <strong>Duration:</strong> 40 minutes, recorded via riverside.fm</p>
            </div>

            <div>
              <SectionTitle>Structure</SectionTitle>
              <ol className="space-y-6 list-decimal list-inside">
                <li>
                    <strong>Arrival (5 min)</strong>
                    <p className="pl-6 italic text-foreground/80">&ldquo;We’re here to honor the journey that brought you here — and the questions you're carrying into the future.&rdquo;</p>
                </li>
                 <li>
                    <strong>Origin Story (10 min)</strong>
                    <ul className="space-y-2 mt-2 pl-6">
                        <ListItem>Who are you, beyond the roles you play?</ListItem>
                        <ListItem>What formative experiences shaped your worldview?</ListItem>
                        <ListItem>Were there moments of rupture, initiation, or awakening?</ListItem>
                        <ListItem>What personal questions or pain points led you to this work?</ListItem>
                    </ul>
                </li>
                <li>
                    <strong>Transformation & Purpose (10 min)</strong>
                    <ul className="space-y-2 mt-2 pl-6">
                        <ListItem>What do you feel you’re here to steward?</ListItem>
                        <ListItem>What systems are you trying to shift, and why?</ListItem>
                        <ListItem>What breakthroughs have you experienced recently?</ListItem>
                        <ListItem>How has your definition of “impact” changed?</ListItem>
                    </ul>
                </li>
                <li>
                    <strong>Insight & Vision (10 min)</strong>
                    <ul className="space-y-2 mt-2 pl-6">
                        <ListItem>What core ideas or frameworks do you want to share with the world?</ListItem>
                        <ListItem>What questions are you exploring now?</ListItem>
                        <ListItem>What future are you actively prototyping?</ListItem>
                        <ListItem>Where are you seeking alignment or collaboration?</ListItem>
                    </ul>
                </li>
                <li>
                    <strong>Closing Signal (5 min)</strong>
                     <ul className="space-y-2 mt-2 pl-6">
                        <ListItem>What do you want to say to others on the path?</ListItem>
                        <ListItem>What kind of people, energy, or support are you calling in?</ListItem>
                    </ul>
                </li>
              </ol>
            </div>

            <div>
              <SectionTitle>Interview Outcomes</SectionTitle>
              <ul className="space-y-3">
                <ListItem>Longform YouTube / podcast episode</ListItem>
                <ListItem>Audio excerpts + visual reels</ListItem>
                <ListItem>AI-generated insight brief (shared internally)</ListItem>
                <ListItem>Inclusion in cross-collaboration map</ListItem>
              </ul>
            </div>
            
            <div>
              <SectionTitle>Storytelling Arcs</SectionTitle>
              <p className="mb-6">To build early momentum and clarity, interviews will be curated around a few thematic arcs:</p>
              <div className="space-y-6">
                  <div>
                      <h4 className="font-bold font-serif text-xl text-primary">ARC 1: “From Breakdown to Breakthrough”</h4>
                      <p>Personal transformations that catalyzed systemic insight. Ideal for showing the humanity behind world-changing work.</p>
                  </div>
                   <div>
                      <h4 className="font-bold font-serif text-xl text-primary">ARC 2: “Working in the Gaps”</h4>
                      <p>Stories from those who are building in liminal, unrecognized, or underfunded spaces. Highlights where innovation is happening under the radar.</p>
                  </div>
                   <div>
                      <h4 className="font-bold font-serif text-xl text-primary">ARC 3: “Designing the New System”</h4>
                      <p>Featuring members actively prototyping alternatives in finance, governance, culture, etc. Frames Pure Network as a living lab for applied systems change.</p>
                  </div>
                   <div>
                      <h4 className="font-bold font-serif text-xl text-primary">ARC 4: “Stewards of the Invisible”</h4>
                      <p>Spotlights those holding space, weaving culture, or tending collective energy. Positions relational intelligence as essential infrastructure.</p>
                  </div>
              </div>
            </div>
             <div className="pt-6 text-center">
                <Button asChild variant="outline">
                    <Link href="/podcast-guest-onboarding">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Prep Guide
                    </Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
