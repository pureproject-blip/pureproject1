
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

const advancedSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  projectGoal: z.string().min(1, { message: 'This field is required.' }),
  collaborators: z.string().min(1, { message: 'This field is required.' }),
  supportNeeded: z.string().min(1, { message: 'This field is required.' }),
  successLookslike: z.string().min(1, { message: 'This field is required.' }),
  valuableOutcomes: z.string().min(1, { message: 'This field is required.' }),
  alignment: z.array(z.string()).refine(value => value.length > 0, 'Please select at least one option.'),
}).merge(contactSchema).merge(profileSchema);

type AdvancedFormData = z.infer<typeof advancedSchema>;

export default function AdvancedPage() {
  const router = useRouter();
  const form = useForm<AdvancedFormData>({
    resolver: zodResolver(advancedSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      projectGoal: '',
      collaborators: '',
      supportNeeded: '',
      successLookslike: '',
      valuableOutcomes: '',
      alignment: [],
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit({
    collectionName: 'advancedApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Expand Your Impact"
      description={<p>For members ready to deepen engagement with more tools, training, and collaborations to accelerate what matters.</p>}
      backLink="/membership"
      backLinkText="Back to Membership Options"
      submissionState={submissionState}
    >
      <Form {...form}>
        <form data-testid="apply-professional" onSubmit={handleSubmit} className="space-y-8">
          <fieldset className="space-y-4">
             <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )}/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ContactInformationFields control={form.control} watch={form.watch} variant="stacked" />
              <ProfileLinkFields control={form.control} watch={form.watch} variant="stacked" />
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <FormField control={form.control} name="projectGoal" render={({ field }) => (<FormItem><FormLabel>What is the most important project or goal you’re working on now?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="collaborators" render={({ field }) => (<FormItem><FormLabel>Which collaborators would move the needle most?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="supportNeeded" render={({ field }) => (<FormItem><FormLabel>Where do you most need support?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="successLookslike" render={({ field }) => (<FormItem><FormLabel>In 12 months, what would success in the Network look like for you?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="valuableOutcomes" render={({ field }) => (<FormItem><FormLabel>What outcomes would make you say “this paid for itself”?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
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
            {isSubmitting ? 'Submitting...' : 'Apply for Advanced Plan'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
