
'use client';

import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ApplicationLayout } from '@/components/forms/ApplicationLayout';
import { contactSchema, profileSchema } from '@/lib/schemas';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';
import { useSubmit } from '@/hooks/use-submit';

const hospitalityArtistSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  experience: z.string().min(10, { message: 'Please describe your hospitality experience.' }),
  hostingArt: z.string().min(10, { message: 'Please describe how you practice the art of hosting.' }),
  certificationInterest: z.string().min(10, { message: 'Please elaborate on your interest in certification.' }),
  aspirations: z.string().min(10, { message: 'Please describe your career aspirations.' }),
}).merge(contactSchema).merge(profileSchema);

type HospitalityArtistData = z.infer<typeof hospitalityArtistSchema>;

export default function HospitalityArtistPage() {
  const router = useRouter();
  const form = useForm<HospitalityArtistData>({
    resolver: zodResolver(hospitalityArtistSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      experience: '',
      hostingArt: '',
      certificationInterest: '',
      aspirations: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<HospitalityArtistData>({
    collectionName: 'hospitalityArtistApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Hospitality Artist Questionnaire"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of the Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>Hospitality Artists are leaders in the art of human connection. Your lifetime membership recognizes your role in modeling The Pure Method and uplifting guest experience across properties.</p>
        </>
      }
      backLink="/#investment"
      backLinkText="Back to Membership Tiers"
      submissionState={submissionState}
    >
      <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <ContactInformationFields control={form.control} watch={form.watch} />
          <ProfileLinkFields control={form.control} watch={form.watch} />
          
          <FormField control={form.control} name="motivation" render={({ field }) => (<FormItem><FormLabel>What motivates you to join The Pure Network as a lifetime member?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="valuesAlignment" render={({ field }) => (<FormItem><FormLabel>How do your personal and professional values align with our guiding principles?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage (training, leadership pathways, hosting residencies)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="experience" render={({ field }) => (<FormItem><FormLabel>Describe your hospitality experience—especially roles emphasizing authentic human connection.</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="hostingArt" render={({ field }) => (<FormItem><FormLabel>How do you currently practice or aim to develop “the art of hosting”?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="certificationInterest" render={({ field }) => (<FormItem><FormLabel>Are you interested in certification in The Pure Method? Why does this matter to you now?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="aspirations" render={({ field }) => (<FormItem><FormLabel>What are your next-step career aspirations, and how might the network support them?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
