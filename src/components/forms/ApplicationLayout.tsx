
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ApplicationLayoutProps {
  title: string;
  description: React.ReactNode;
  children?: React.ReactNode;
  submissionState?: 'idle' | 'success' | 'error';
  successContent?: React.ReactNode;
  backLink?: string;
  backLinkText?: string;
  cardMaxWidth?: string;
}

export const ApplicationLayout: React.FC<ApplicationLayoutProps> = ({
  title,
  description,
  children,
  submissionState = 'idle',
  successContent,
  backLink,
  backLinkText,
  cardMaxWidth = "max-w-3xl",
}) => {
  const defaultSuccessContent = (
    <div className="text-center p-8 flex flex-col items-center">
      <CheckCircle className="w-16 h-16 text-primary mb-6" />
      <h3 className="text-2xl font-serif font-semibold text-primary">Thank You!</h3>
      <p className="mt-4 text-foreground/80 max-w-md mx-auto">
        Your submission has been received. We appreciate you taking the time to connect and will be in touch shortly.
      </p>
    </div>
  );

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background p-4 md:py-12">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/forms%2Ffile_00000000654461fda595aed89c005fa4.png?alt=media&token=95e1e547-5a2b-4f84-b915-7974c0a8c6eb"
        alt="A subtle, textured background for the application forms."
        data-ai-hint="abstract texture"
        fill
        className="object-cover"
        priority
      />
      <Card className={`w-full ${cardMaxWidth} z-20 bg-background/90 backdrop-blur-sm`}>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif">{title}</CardTitle>
          <CardDescription className="text-md max-w-2xl mx-auto space-y-4">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submissionState === 'success' ? (successContent || defaultSuccessContent) : children}
        </CardContent>
        {backLink && backLinkText && (
           <CardFooter className="flex justify-center pt-4">
            <Button variant="ghost" asChild>
              <Link href={backLink}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {backLinkText}
              </Link>
            </Button>
          </CardFooter>
        )}
      </Card>
    </main>
  );
};
