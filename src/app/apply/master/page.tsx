
'use client';

import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ApplicationLayout } from '@/components/forms/ApplicationLayout';
import { useSubmit } from '@/hooks/use-submit';
import { contactSchema, profileSchema } from '@/lib/schemas';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { ProfileLinkFields } from '@/components/forms/ProfileLinkFields';

const alignmentOptions = [
  { id: 'contribute', label: 'Contribute to a culture of connection' },
  { id: 'show_up', label: 'Show up consistently and grow' },
  { id: 'refer', label: 'Refer aligned members when it feels right' },
];

const masterSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  vision: z.string().min(1, { message: 'This field is required.' }),
  contribution: z.string().min(1, { message: 'This field is required.' }),
  tools: z.string().min(1, { message: 'This field is required.' }),
  message: z.string().min(1, { message: 'This field is required.' }),
  support: z.string().min(1, { message: 'This field is required.' }),
  alignment: z.array(z.string()).refine(value => value.length > 0, 'Please select at least one option.'),
}).merge(contactSchema).merge(profileSchema);

type MasterFormData = z.infer<typeof masterSchema>;

export default function MasterPage() {
  const router = useRouter();
  const form = useForm<MasterFormData>({
    resolver: zodResolver(masterSchema),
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
      alignment: [],
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'masterApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Lead & Amplify"
      description={<p>For leaders ready to fully harness the Network with premium tools, visibility, and high-touch collaboration.</p>}
      backLink="/membership"
      backLinkText="Back to Membership Options"
      submissionState={submissionState}
    >
      <Form {...form}>
        <form data-testid="apply-master" onSubmit={handleSubmit} className="space-y-8">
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

          <fieldset>
             <FormField
              control={form.control}
              name="alignment"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-lg font-semibold font-serif">I’m joining to…</FormLabel>
                  </div>
                  {alignmentOptions.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="alignment"
                      render={({ field }) => {
                        return (
                          <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0 mb-3">
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item.id)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...(field.value || []), item.id])
                                    : field.onChange(field.value?.filter((value) => value !== item.id));
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">{item.label}</FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
          </fieldset>
          
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Apply for Master Plan'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
