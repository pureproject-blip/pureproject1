
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useSubmit } from '@/hooks/use-submit';
import { contactSchema, profileSchema } from '@/lib/schemas';
import Link from 'next/link';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';
import { useToast } from '@/hooks/use-toast';

const entrySchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  referrerName: z.string().min(1, { message: 'Referrer name is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
}).merge(contactSchema).merge(profileSchema);

type EntryFormData = z.infer<typeof entrySchema>;

export default function EntryPage() {
  const router = useRouter();
  const { toast } = useToast();
  const form = useForm<EntryFormData>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      referrerName: '',
      password: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'entrySubmissions',
    form,
    onSuccess: () => {
      toast({ title: "Welcome!", description: "You have successfully entered the network." });
      router.push('/');
    },
  });
  
  const handleFormSubmit = async (data: EntryFormData) => {
    if (data.password.toLowerCase() !== 'weareconnected') {
      form.setError('password', {
        type: 'manual',
        message: 'The password you entered is incorrect.',
      });
      return;
    }
    await handleSubmit(data);
  };


  return (
    <main className="min-h-screen bg-background">
       <section className="relative h-screen w-screen text-white overflow-hidden">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Homepage%2Ffile_000000004e9c61f4a25aa4876013dedc.png?alt=media&token=5d2f88d8-a5f9-42ae-b28c-e52907a0daa0"
          alt="A serene nature scene that inspires a feeling of presence and calm."
          data-ai-hint="serene nature"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10"></div>
        <div className="relative z-20 container mx-auto px-6 h-full flex justify-between items-end pb-8">
          <div className="max-w-xl text-left">
            <h1 className="text-3xl font-serif leading-tight drop-shadow-lg">
              <strong className="font-extrabold">Presence</strong> is
              <br />
              the destination
            </h1>
          </div>
          <div className="text-right space-y-1">
              <p className="text-sm drop-shadow-md font-sans leading-tight">
                  A private, member-only network for the<br />architects of a new culture
              </p>
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-secondary">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-foreground">You belong here</h2>
          <h3 className="mt-2 text-2xl md:text-3xl font-serif text-foreground/80">Your energy is the fuel</h3>
          <p className="mt-6 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
            Your vision, your passion, commitment and unique abilities unlock incredible opportunities. Join us in nurturing a highly-curated network of visionary leaders collaborating to transform vision into reality; creating effective outcomes that save time, money and energy.
          </p>
        </div>
      </section>
      
      <section className="relative py-12 sm:py-16 bg-background">
        <Image
            src="https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/forms%2Ffile_00000000654461fda595aed89c005fa4.png?alt=media&token=95e1e547-5a2b-4f84-b915-7974c0a8c6eb"
            alt="A subtle, textured background for the application forms."
            data-ai-hint="abstract texture"
            fill
            className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
        <div className="relative z-10 container mx-auto px-6">
            <Card className="w-full max-w-2xl mx-auto bg-background/90 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-serif">Enter the Network</CardTitle>
                <CardDescription>
                  This is a private, member-only network. Access is by referral. If you have not been referred, you may <Button variant="link" asChild className="p-0 h-auto"><Link href="/request-invitation">request an invitation</Link></Button>.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
                      <fieldset className="space-y-4">
                         <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <ContactInformationFields control={form.control} watch={form.watch} variant="stacked" />
                          <ProfileLinkFields control={form.control} watch={form.watch} variant="stacked" />
                        </div>
                      </fieldset>
                      
                      <fieldset className="space-y-4">
                        <FormField
                          control={form.control}
                          name="referrerName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Referrer's First Name</FormLabel>
                              <FormControl><Input {...field} /></FormControl>
                              <p className="text-sm text-muted-foreground">This is important. We want to thank and reward them for making the connection!</p>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Password</FormLabel>
                              <FormControl><Input type="password" {...field} /></FormControl>
                               <p className="text-sm text-muted-foreground">Please enter the password provided by your referrer.</p>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </fieldset>
                      
                      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                        {isSubmitting ? 'Submitting...' : 'Enter the Network'}
                      </Button>
                    </form>
                  </Form>
              </CardContent>
            </Card>
        </div>
      </section>
    </main>
  );
}
