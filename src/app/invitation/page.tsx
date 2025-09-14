
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function InvitationPage() {
  return (
    <div className="bg-secondary text-foreground">
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
        <Card className="w-full max-w-4xl text-center shadow-2xl rounded-lg mt-20 mb-20 bg-background">
          <CardHeader className="p-8 md:p-12">
            <CardTitle className="text-5xl font-bold font-serif text-primary">An invitation into the circle</CardTitle>
            <p className="text-2xl font-serif text-foreground/80 mt-2">From my heart, to you</p>
          </CardHeader>
          <CardContent className="space-y-6 px-8 md:px-12 pb-8 md:pb-12 text-lg font-light leading-relaxed text-foreground/90">
            <p>Dear friend,</p>
            <p>
              As early innovators, it can sometimes feel like a lonely path. But we are not alone. We are alone together. This is the vision for The Institute — a place where we connect, collaborate, and create spaces and experiences for a new culture to emerge. One rooted in authentic connection and an experience of wholeness.
            </p>
            <p>
              At its core, The Institute is a training ground for the mindset, qualities, and skills to foster a culture of connection — within ourselves, our relationships, and with life itself. Our network exists to support this vision, aligning people and resources so we can bring it into reality.
            </p>
            <p>
              This letter is both personal and practical: I would love for you to become a Founding Member of the Network. Together, we will launch this next chapter — shaping a future where presence is the destination, and connection is the path.
            </p>
            <p>
              As part of this, I am launching a new podcast. I’d be honored to host you as one of my first guests, and to share your voice as part of the story we are building together.
            </p>
            <p>Let’s step into this moment, side by side.</p>
            <p>With deep gratitude,</p>
            <p className="font-serif text-primary text-xl">— Ryan</p>

            <div className="pt-6">
                <p className="text-foreground/80">If you feel called, let’s begin this journey together.</p>
                <Button asChild variant="link" size="lg" className="mt-2">
                    <Link href="/membership">→ Become a Founding Member</Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
