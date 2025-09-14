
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
import { useSubmit } from '@/hooks/use-submit';
import { contactSchema, profileSchema } from '@/lib/schemas';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';

const partnerSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  vision: z.string().min(1, { message: 'This field is required.' }),
  contribution: z.string().min(1, { message: 'This field is required.' }),
  tools: z.string().min(1, { message: 'This field is required.' }),
  message: z.string().min(1, { message: 'This field is required.' }),
  support: z.string().min(1, { message: 'This field is required.' }),
}).merge(contactSchema).merge(profileSchema);

type PartnerFormData = z.infer<typeof partnerSchema>;

export default function PartnerPage() {
  const router = useRouter();
  const form = useForm<PartnerFormData>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      vision: '',
      contribution: '',
      tools: '',
      message: '',
      support: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'partnerApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Partner Plan"
      description={<p>For leaders ready to fully harness the Network with premium tools, visibility, and high-touch collaboration.</p>}
      backLink="/membership"
      backLinkText="Back to Membership Options"
      submissionState={submissionState}
    >
      <Form {...form}>
        <form data-testid="apply-partner" onSubmit={handleSubmit} className="space-y-8">
          <fieldset className="space-y-4">
             <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ContactInformationFields control={form.control} watch={form.watch} variant="stacked" />
              <ProfileLinkFields control={form.control} watch={form.watch} variant="stacked" />
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <FormField control={form.control} name="vision" render={({ field }) => (<FormItem><FormLabel>What vision are you most committed to bringing to life in the next 2–3 years?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="contribution" render={({ field }) => (<FormItem><FormLabel>How do you see yourself contributing to the growth of the Network?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="tools" render={({ field }) => (<FormItem><FormLabel>Which tools excite you most?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="message" render={({ field }) => (<FormItem><FormLabel>If we could amplify your voice globally, what message should be shared?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="support" render={({ field }) => (<FormItem><FormLabel>What premium support would be most valuable in the next 90 days?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          </fieldset>
          
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Apply for Partner Plan'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
