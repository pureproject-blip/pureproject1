
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ApplicationLayout } from '@/components/forms/ApplicationLayout';
import { CheckCircle } from 'lucide-react';

export default function ThanksPage() {
  return (
    <ApplicationLayout
      title="Welcome, Explorer."
      description={
        <>
          <p data-testid="apply-thanks" className="max-w-xl mx-auto">
           Thank you for applying. We’ll review your submission and follow up with next steps and your onboarding conversation.
          </p>
        </>
      }
    >
      <div className="text-center pt-2 pb-2 flex flex-col items-center">
        <CheckCircle className="w-12 h-12 text-primary mb-6" />
        <Button asChild size="lg" className="mt-2">
          <Link href="/membership">Back to Membership</Link>
        </Button>
      </div>
    </ApplicationLayout>
  );
}
