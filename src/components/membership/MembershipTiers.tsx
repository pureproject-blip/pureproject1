
import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, Star, Award } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const tiers = [
  {
    title: "Explorer",
    descriptor: "For individuals seeking inspiration, growth, and belonging.",
    price: "$35/mo or $350/yr",
    benefits: [
      "Access to the network for connection and collaboration.",
      "Participation in institute programs (discounted or included by tier).",
      "Collaboration mapping (recorded conversation → mapped opportunities).",
      "Visibility via content creation and amplification tools.",
      "Member marketplace access (exclusive offerings and co-created packages).",
      "Ambassador credit rewards for aligned referrals.",
      "No-Fluff Transparency Promise — only real, tangible value.",
    ],
    applyLink: "/apply/explorer"
  },
  {
    title: "Advanced",
    descriptor: "For creators, experts, and influencers ready to collaborate and grow.",
    price: "$75/mo or $750/yr",
    benefits: [
      "All Explorer benefits",
      "Priority matchmaking with members across categories",
      "Ability to list offerings in the member marketplace",
      "Early access to collaboration opportunities",
      "Discounted enrollment in all Institute programs",
    ],
    applyLink: "/apply/advanced"
  },
  {
    title: "Master",
    descriptor: "For partners and professionals seeking strategic support and advanced tools.",
    price: "$150/mo or $1,500/yr",
    benefits: [
      "All Explorer & Advanced benefits",
      "Member Companion Chatbot — real-time connection and opportunity surfacing",
      "Conversation-to-Content — turn authentic conversations into professional reels, posts, and audiograms",
      "Strategic support for projects and deals",
    ],
    applyLink: "/apply/master"
  }
];

const TierCard: React.FC<{ tier: typeof tiers[0] }> = ({ tier }) => (
  <Card className="flex flex-col bg-card shadow-sm h-full max-w-md mx-auto">
    <CardHeader>
      <CardTitle className="text-3xl font-bold font-serif text-foreground">{tier.title}</CardTitle>
      <CardDescription className="text-md text-foreground/80 min-h-[3rem]">{tier.descriptor}</CardDescription>
      <p className="text-xl font-semibold text-primary pt-2">{tier.price}</p>
    </CardHeader>
    <CardContent className="flex-grow">
      {tier.benefits.length > 0 && (
        <ul className="space-y-3">
          {tier.benefits.map((benefit: string, index: number) => (
            <li key={index} className="flex items-start text-left">
              <Check className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" />
              <span className="font-light text-foreground/90">{benefit}</span>
            </li>
          ))}
        </ul>
      )}
    </CardContent>
    <CardFooter>
        <Button asChild className="w-full">
        <Link href={tier.applyLink}>Apply Now</Link>
      </Button>
    </CardFooter>
  </Card>
);

const MembershipTiers: React.FC = () => {
  return (
    <section id="membership" className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-foreground">You are a pioneer</h1>
          <h2 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">Save time, money, and energy while creating with presence alongside people who share your values.</h2>
          <p className="mt-4 text-foreground/80">As one of our first 200 members, you not only have the opportunity to shape the direction of The Network and The Institute, you have exclusive access to exceptional benefits only available to our pioneers.</p>
        </div>

        <Card className="max-w-4xl mx-auto mb-16 bg-primary/10 border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-serif text-primary">Special Early Access</CardTitle>
              <CardDescription className="text-lg font-semibold text-foreground/90">
                Pioneer Members — Only 200 spots available
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-center text-foreground/80">
                Be among the first to define The Network and The Institute.
              </p>
              <ul className="space-y-3 text-left max-w-2xl mx-auto">
                <li className="flex items-start"><Star className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" /><span><strong>Pioneer Pricing:</strong> Lowest rates ever offered (locked in for life).</span></li>
                <li className="flex items-start"><Star className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" /><span><strong>Early Credits:</strong> toward programs, events, and stays.</span></li>
                <li className="flex items-start"><Star className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-primary" /><span><strong>Founding Badge:</strong> A special recognition of your early support.</span></li>
              </ul>
              <div className="bg-background/50 rounded-lg p-4 max-w-2xl mx-auto">
                <h4 className="font-semibold text-center text-foreground mb-3 font-serif">Milestone Perks</h4>
                <ul className="space-y-2 text-sm">
                   <li className="flex items-start"><Award className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0 text-primary" /><span><strong>First 50:</strong> Dedicated personal strategy session, Institute programs at cost for 1 year + First 100 perks.</span></li>
                   <li className="flex items-start"><Award className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0 text-primary" /><span><strong>First 100:</strong> Invitation to exclusive virtual gatherings & masterminds.</span></li>
                </ul>
              </div>
            </CardContent>
        </Card>

        <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-2xl md:text-3xl font-serif text-foreground/80 font-bold">
                Choose the plan that fits your journey and step into a network designed to help you thrive.
            </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch justify-center">
          {tiers.map((tier) => (
            <div key={tier.title} className="flex">
                <TierCard tier={tier} />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default MembershipTiers;
