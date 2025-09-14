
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

const propertyOwnerSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  propertyVision: z.string().min(10, { message: 'Please describe your property vision.' }),
  partnershipVision: z.string().min(10, { message: 'Please elaborate on your partnership vision.' }),
  needs: z.string().min(10, { message: 'Please outline your needs.' }),
  outcomes: z.string().min(10, { message: 'Please describe your desired outcomes.' }),
}).merge(contactSchema).merge(profileSchema);

type PropertyOwnerData = z.infer<typeof propertyOwnerSchema>;

export default function PropertyOwnerPage() {
  const router = useRouter();
  const form = useForm<PropertyOwnerData>({
    resolver: zodResolver(propertyOwnerSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      propertyVision: '',
      partnershipVision: '',
      needs: '',
      outcomes: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<PropertyOwnerData>({
    collectionName: 'propertyOwnerApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Purposeful Property Owner Questionnaire"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of the Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>As a Property Partner, you steward places that embody connection and wellbeing. Your lifetime membership acknowledges your role in elevating properties into exemplars of purposeful hospitality.</p>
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
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage with the community (knowledge exchange, pilot projects, hosting programs, etc.)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="propertyVision" render={({ field }) => (<FormItem><FormLabel>Describe your property or development vision (location, type, current operations, potential for wellness hospitality).</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="partnershipVision" render={({ field }) => (<FormItem><FormLabel>How do you envision partnering with The Pure Project to integrate your property into the network?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="needs" render={({ field }) => (<FormItem><FormLabel>Are you seeking aligned capital, operational expertise, or both? Please outline your needs.</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="outcomes" render={({ field }) => (<FormItem><FormLabel>What outcomes do you hope to achieve (guest experience, financial performance, long-term value creation)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Questionnaire'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
