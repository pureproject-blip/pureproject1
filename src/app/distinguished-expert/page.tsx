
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

const distinguishedExpertSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  expertise: z.string().min(10, { message: 'Please describe your area(s) of expertise.' }),
  contribution: z.string().min(10, { message: 'Please describe your potential contributions.' }),
  projects: z.string().min(10, { message: 'Please share relevant projects.' }),
  availability: z.string().min(10, { message: 'Please describe your availability.' }),
}).merge(contactSchema).merge(profileSchema);

type DistinguishedExpertData = z.infer<typeof distinguishedExpertSchema>;

export default function DistinguishedExpertPage() {
  const router = useRouter();
  const form = useForm<DistinguishedExpertData>({
    resolver: zodResolver(distinguishedExpertSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      expertise: '',
      contribution: '',
      projects: '',
      availability: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<DistinguishedExpertData>({
    collectionName: 'distinguishedExpertApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Distinguished Expert Questionnaire"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of the Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>As an Expert Guide, you contribute specialized knowledge that shapes properties, programs, and training. Your lifetime membership recognizes your role in advancing hospitality innovation.</p>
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
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage (advisory, workshops, research, curriculum, pilots)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="expertise" render={({ field }) => (<FormItem><FormLabel>Describe your area(s) of expertise within wellness hospitality (e.g., design/architecture, operations, wellness programming, tech, finance).</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="contribution" render={({ field }) => (<FormItem><FormLabel>How can your expertise most meaningfully contribute to the network’s evolution?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="projects" render={({ field }) => (<FormItem><FormLabel>Share one or two relevant projects and the outcomes you helped create.</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="availability" render={({ field }) => (<FormItem><FormLabel>What is your availability for collaboration over the next 6–12 months?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
