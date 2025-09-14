
import React from 'react';
import { UserCheck, BotMessageSquare, Sparkles, PlayCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <Card className="bg-background/50 text-left h-full">
    <CardHeader>
      <CardTitle className="flex items-center text-xl font-serif">
        {icon}
        <span className="ml-3">{title}</span>
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-foreground/80 font-light">{description}</p>
    </CardContent>
  </Card>
);


const WhyTheNetworkMatters: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-secondary">
      <div className="container mx-auto px-6 max-w-5xl text-center">
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Value in action</h2>
            <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">Handcrafted collaboration at scale</h3>
            <p className="mt-6 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
              The Network is designed to save members time, money, and energy by aligning the right people, projects, and opportunities at exactly the right moment. Through a thoughtful onboarding process and intelligent collaboration mapping, members discover high-value opportunities while focusing more on what they love.
            </p>
        </div>

        <div className="mt-20 max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Our system of connection</h2>
          <p className="mt-4 text-foreground/80 font-light leading-relaxed max-w-3xl mx-auto">
            These are the core elements that make The Network a living, breathing ecosystem; ensuring every member feels seen, supported, and connected.
          </p>
          <div className="mt-6">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="link" className="text-lg">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Watch the explainer video
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl p-0">
                <DialogHeader>
                    <DialogTitle className="sr-only">Explainer Video</DialogTitle>
                    <DialogDescription className="sr-only">A video explaining how The Network's system of connection works.</DialogDescription>
                </DialogHeader>
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/PmgKhvH-LgI?autoplay=1"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
             <FeatureCard 
              icon={<UserCheck className="w-6 h-6 text-primary" />}
              title="Onboarding & Connection"
              description="Every journey begins with a member onboarding conversation that captures your story, values, and goals. This is transformed into a living profile that evolves with you, ensuring the right collaborators and opportunities surface at the right time."
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-primary" />}
              title="Content Creator"
              description="Captured from our onboarding conversation, your words are transformed into professional media clips that amplify your presence within The Network."
            />
            <FeatureCard 
              icon={<BotMessageSquare className="w-6 h-6 text-primary" />}
              title="Companion Chatbot"
              description="Your personal AI companion lives where you do; on WhatsApp, Telegram, or your platform of choice. It keeps your profile fresh and surfaces collaborations and opportunities in real time, with our human team always in the loop to ensure every connection remains personal."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTheNetworkMatters;
