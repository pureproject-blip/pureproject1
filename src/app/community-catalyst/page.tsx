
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

const communityCatalystSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  experienceTypes: z.string().min(10, { message: 'Please describe the types of experiences you have hosted.' }),
  audience: z.string().min(10, { message: 'Please describe the communities you engage.' }),
  valueCoCreation: z.string().min(10, { message: 'Please describe how you envision co-creating value.' }),
  availability: z.string().min(10, { message: 'Please describe your availability.' }),
}).merge(contactSchema).merge(profileSchema);

type CommunityCatalystData = z.infer<typeof communityCatalystSchema>;

export default function CommunityCatalystPage() {
  const router = useRouter();
  const form = useForm<CommunityCatalystData>({
    resolver: zodResolver(communityCatalystSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      experienceTypes: '',
      audience: '',
      valueCoCreation: '',
      availability: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<CommunityCatalystData>({
    collectionName: 'communityCatalystApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Community Catalyst Questionnaire"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of the Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>Community Catalysts design and host experiences that grow culture and connection. Your lifetime membership recognizes your role in activating properties and programs across the network.</p>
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
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage (events, retreats, residencies, collaborations)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="experienceTypes" render={({ field }) => (<FormItem><FormLabel>What types of experiences have you hosted—or wish to host—within hospitality and wellbeing?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="audience" render={({ field }) => (<FormItem><FormLabel>Which communities or audiences do you already engage that you’d activate through the network?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="valueCoCreation" render={({ field }) => (<FormItem><FormLabel>How do you envision co-creating value with properties (programming, partnerships, measurable outcomes)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="availability" render={({ field }) => (<FormItem><FormLabel>What is your typical planning horizon and availability for activations?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
