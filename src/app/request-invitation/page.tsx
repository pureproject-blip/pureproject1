
'use client';

import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { profileSchema } from '@/lib/schemas';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';
import { useSubmit } from '@/hooks/use-submit';

const invitationSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Please tell us a bit more about your interest.' }),
}).merge(profileSchema);

type InvitationData = z.infer<typeof invitationSchema>;

export default function RequestInvitationPage() {
  const form = useForm<InvitationData>({
    resolver: zodResolver(invitationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      message: '',
    },
  });

  const { isSubmitting, submissionState, handleSubmit } = useSubmit<InvitationData>({
    collectionName: 'invitationRequests',
    form,
  });

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background p-4">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <Image 
        src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/forms%2Ffile_00000000654461fda595aed89c005fa4.png?alt=media&token=95e1e547-5a2b-4f84-b915-7974c0a8c6eb"
        alt="A subtle, textured background for the application forms."
        data-ai-hint="abstract texture"
        fill
        className="object-cover"
        priority
      />
      <Card className="w-full max-w-lg z-20 bg-background/90 backdrop-blur-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif">Request an Invitation</CardTitle>
          <CardDescription className="text-md">
            We are building a curated network of visionary leaders dedicated to effective collaborations that save time, money and energy, so that you can focus on what you love.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submissionState === 'success' ? (
            <div className="text-center p-8">
              <h3 className="text-2xl font-serif font-semibold text-primary">Thank You for Your Interest!</h3>
              <p className="mt-4 text-foreground/80">Your request for an invitation has been received. We appreciate your interest in joining our community and will be in touch shortly.</p>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="e.g. Alex Chen" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="alex.chen@example.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>

                <ProfileLinkFields control={form.control} watch={form.watch} variant='stacked' />

                <FormField control={form.control} name="message" render={({ field }) => (<FormItem><FormLabel>Your Interest</FormLabel><FormControl><Textarea placeholder="Tell us about your interest in The Pure Project and what you hope to contribute to the network..." className="min-h-[120px]" {...field} /></FormControl><FormMessage /></FormItem>)} />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
        <CardFooter className="flex justify-center pt-4">
          <Button variant="ghost" asChild>
            <Link href="/entry">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Member Entry
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
