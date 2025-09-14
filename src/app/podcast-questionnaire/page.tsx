
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { ApplicationLayout } from '@/components/forms/ApplicationLayout';
import { contactSchema, profileSchema } from '@/lib/schemas';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';
import { useSubmit } from '@/hooks/use-submit';

// Removed the profilePhoto field to simplify the form and avoid upload errors.
const podcastQuestionnaireSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'A valid email is required.'}),
  organization: z.string().optional(),
  shortBio: z.string().min(10, { message: 'Please provide a short bio.' }),
  topics: z.string().min(10, { message: 'Please share some topics.' }),
  specifics: z.string().optional(),
  collaborators: z.string().optional(),
  mediaReleaseConsent: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the media release.',
  }),
}).merge(contactSchema).merge(profileSchema);

type PodcastQuestionnaireData = z.infer<typeof podcastQuestionnaireSchema>;

export default function PodcastQuestionnairePage() {
  const form = useForm<PodcastQuestionnaireData>({
    resolver: zodResolver(podcastQuestionnaireSchema),
    defaultValues: {
      fullName: '',
      email: '',
      contactPlatform: 'email',
      contactDetails: '',
      organization: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      shortBio: '',
      topics: '',
      specifics: '',
      collaborators: '',
      mediaReleaseConsent: false,
    },
  });
  
  const fullName = form.watch('fullName');

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'podcastQuestionnaires',
    form,
  });
  
  const successContent = (
    <div className="text-center p-8 flex flex-col items-center">
      <h3 className="text-2xl font-serif font-semibold text-primary">Thank You!</h3>
      <p className="mt-4 text-foreground/80 max-w-md mx-auto">Your information has been submitted. The final step is to schedule a time for our conversation.</p>
        <Button asChild size="lg" className="mt-8">
        <a href="https://calendly.com/pureproject/connect" target="_blank" rel="noopener noreferrer">
          <Calendar className="mr-2 h-5 w-5" />
          Schedule Your Podcast
        </a>
      </Button>
    </div>
  );

  return (
    <ApplicationLayout
      title="Pre-conversation Questionnaire & Media Release"
      description={<p>Thank you for contributing your story to The Pure Project. Please share a few details to help us prepare and represent your work fully.</p>}
      submissionState={submissionState}
      successContent={successContent}
      backLink="/podcast-guest-onboarding"
      backLinkText="Back to Prep Guide"
    >
      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
              <FormField control={form.control} name="email" render={({ field }) => ( <FormItem> <FormLabel>Email</FormLabel> <FormControl><Input type="email" {...field} /></FormControl> <FormMessage /> </FormItem> )} />
          </div>

          <ContactInformationFields control={form.control} watch={form.watch} />
          <FormField control={form.control} name="organization" render={({ field }) => ( <FormItem> <FormLabel>Organization / Affiliation (if any)</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
          <ProfileLinkFields control={form.control} watch={form.watch} />
          <FormField control={form.control} name="shortBio" render={({ field }) => ( <FormItem> <FormLabel>Short Bio (2–3 sentences)</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
          
          <FormField control={form.control} name="topics" render={({ field }) => ( <FormItem> <FormLabel>What topics or questions are most alive for you right now?</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
          <FormField control={form.control} name="specifics" render={({ field }) => ( <FormItem> <FormLabel>Anything specific you'd like us to ask or avoid?</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
          <FormField control={form.control} name="collaborators" render={({ field }) => ( <FormItem> <FormLabel>Are there collaborators or movements you want to uplift?</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>

          <div>
            <h3 className="text-xl font-serif font-semibold mb-4">Media Release</h3>
            <div className="p-4 border rounded-md bg-secondary/50 space-y-2 text-sm text-foreground/80">
                <p>I, <strong>{fullName || '[Full Name]'}</strong>, hereby grant The Pure Project the right to record, use, edit, and publish my voice, image, likeness, and any statements shared during my participation in The Pure Project podcast.</p>
                <p>I understand that the content may be published in full or excerpted, remixed into derivative works (including AI-generated briefs), and used for public educational and promotional purposes.</p>
                <p>I waive any right to inspect or approve the final materials. I retain personal ownership of my spoken words but grant Pure Network an irrevocable, royalty-free license to use the content created through this collaboration.</p>
            </div>
            <FormField control={form.control} name="mediaReleaseConsent" render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md py-4">
                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="font-normal">By checking this box, I confirm that I have read, understood, and agree to the Media Release. This serves as my digital signature.</FormLabel>
                  <FormMessage />
                </div>
              </FormItem>
            )} />
          </div>
          
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit & Schedule Podcast'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
