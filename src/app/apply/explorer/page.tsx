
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

const explorerSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  inspiration: z.string().min(1, 'This field is required.'),
  mattersMost: z.string().min(1, 'This field is required.'),
  perspective: z.string().min(1, 'This field is required.'),
  helpWith: z.string().optional(),
  alignment: z.array(z.string()).refine(value => value.length > 0, 'Please select at least one option.'),
  plan: z.string(),
  tier: z.string(),
  source: z.string(),
  status: z.string(),
}).merge(contactSchema).merge(profileSchema);

type ExplorerFormData = z.infer<typeof explorerSchema>;

export default function ExplorerPage() {
  const router = useRouter();
  const form = useForm<ExplorerFormData>({
    resolver: zodResolver(explorerSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      inspiration: '',
      mattersMost: '',
      perspective: '',
      helpWith: '',
      alignment: [],
      plan: 'Explorer',
      tier: 'Explorer',
      source: 'website',
      status: 'submitted',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'applications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Start Your Journey of Connection"
      description={<p>For those stepping into the Network with curiosity. Explorer is about alignment, discovery, and first collaborations.</p>}
      cardMaxWidth="max-w-2xl"
      backLink="/membership"
      backLinkText="Back to Membership Options"
      submissionState={submissionState}
    >
      <Form {...form}>
        <form data-testid="apply-explorer" onSubmit={handleSubmit} className="space-y-8">
          <fieldset className="space-y-4">
             <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ContactInformationFields control={form.control} watch={form.watch} variant="stacked" />
              <ProfileLinkFields control={form.control} watch={form.watch} variant="stacked" />
            </div>
          </fieldset>
          
          <fieldset className="space-y-4">
            <FormField control={form.control} name="inspiration" render={({ field }) => ( <FormItem> <FormLabel>What inspired you to join as an Explorer?</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
            
            <FormField
              control={form.control}
              name="mattersMost"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What matters most right now?</FormLabel>
                  <FormControl><Textarea {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField control={form.control} name="perspective" render={({ field }) => ( <FormItem> <FormLabel>What unique perspective or energy do you bring to the Network?</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
            <FormField control={form.control} name="helpWith" render={({ field }) => ( <FormItem> <FormLabel>If the Network could help you with one thing this year, what would it be? (Optional)</FormLabel> <FormControl><Textarea {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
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
            {isSubmitting ? 'Submitting...' : 'Apply as Explorer'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
