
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

const passionateSupporterSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  excitement: z.string().min(10, { message: 'Please elaborate on what excites you.' }),
  drawnTo: z.string().min(10, { message: 'Please describe which aspects you are most drawn to.' }),
  contribution: z.string().min(10, { message: 'Please describe your potential contributions.' }),
}).merge(contactSchema).merge(profileSchema);

type PassionateSupporterData = z.infer<typeof passionateSupporterSchema>;

export default function PassionateSupporterPage() {
  const router = useRouter();
  const form = useForm<PassionateSupporterData>({
    resolver: zodResolver(passionateSupporterSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      excitement: '',
      drawnTo: '',
      contribution: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<PassionateSupporterData>({
    collectionName: 'passionateSupporterApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Passionate Supporter Questionnaire"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of the Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>Passionate Supporters energize the ecosystem through participation and advocacy. Your lifetime membership recognizes your role in catalyzing the Institute and sustaining a values-aligned community.</p>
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
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage (events, learning, community building, hosting small gatherings, storytelling)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="excitement" render={({ field }) => (<FormItem><FormLabel>What most excites you about supporting the Institute and the network’s growth?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="drawnTo" render={({ field }) => (<FormItem><FormLabel>Which aspects of the network (stays, retreats, programs, global expansion) are you most drawn to?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="contribution" render={({ field }) => (<FormItem><FormLabel>Are there skills, relationships, or resources you’d like to contribute to help the movement thrive?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
