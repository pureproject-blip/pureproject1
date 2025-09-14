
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const visionaryInvestorSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
  motivation: z.string().min(10, { message: 'Please elaborate on your motivation.' }),
  valuesAlignment: z.string().min(10, { message: 'Please elaborate on your values alignment.' }),
  engagement: z.string().min(10, { message: 'Please describe your desired engagement.' }),
  investmentPhilosophy: z.string().min(10, { message: 'Please describe your investment philosophy.' }),
  experience: z.string().min(10, { message: 'Please describe your relevant experience.' }),
  impact: z.string().min(10, { message: 'Please elaborate on what matters most to you.' }),
  contribution: z.string().min(10, { message: 'Please describe your unique contributions.' }),
}).merge(contactSchema).merge(profileSchema);

type VisionaryInvestorData = z.infer<typeof visionaryInvestorSchema>;

export default function VisionaryInvestorPage() {
  const router = useRouter();
  const form = useForm<VisionaryInvestorData>({
    resolver: zodResolver(visionaryInvestorSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
      profilePlatform: 'linkedin',
      profileLink: '',
      motivation: '',
      valuesAlignment: '',
      engagement: '',
      investmentPhilosophy: '',
      experience: '',
      impact: '',
      contribution: '',
    },
  });

  const { isSubmitting, handleSubmit, submissionState } = useSubmit<VisionaryInvestorData>({
    collectionName: 'visionaryInvestorApplications',
    form,
    onSuccess: () => router.push('/apply/thanks'),
  });

  return (
    <ApplicationLayout
      title="Visionary Investor Application"
      description={
        <>
          <p>Welcome to The Pure Network. We are a circle of committed visionaries shaping the future of hospitality. This application is for our Lifetime Membership — a special group recognized for catalyzing the launch of The Institute. It’s a thoughtful questionnaire to ensure values alignment and fit.</p>
          <p>As a Visionary Investor, you help unlock pioneering properties and guide strategic direction. Your lifetime membership acknowledges your catalytic role in growing a values-aligned hospitality network.</p>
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

          <ContactInformationFields control={form.control} watch={form.watch}>
             <FormField
                control={form.control}
                name="contactPlatform"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Preferred Communication Platform</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select one" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="telegram">Telegram</SelectItem>
                        <SelectItem value="phone-call">Phone Call</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </ContactInformationFields>

          <ProfileLinkFields control={form.control} watch={form.watch} />
          
          <FormField control={form.control} name="motivation" render={({ field }) => (<FormItem><FormLabel>What motivates you to join The Pure Network as a lifetime member?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="valuesAlignment" render={({ field }) => (<FormItem><FormLabel>How do your personal and professional values align with our guiding principles?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="engagement" render={({ field }) => (<FormItem><FormLabel>How would you like to engage with the community (e.g., advisory, co-creation, light-touch participation)?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="investmentPhilosophy" render={({ field }) => (<FormItem><FormLabel>What is your investment philosophy, and how does it guide your decisions?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="experience" render={({ field }) => (<FormItem><FormLabel>What experience do you have with investing in real estate, wellness hospitality, or purpose-driven ventures?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="impact" render={({ field }) => (<FormItem><FormLabel>When you consider the impact of your participation, what matters most—measurable returns, cultural transformation, or a balance of both? Please explain.</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />
          <FormField control={form.control} name="contribution" render={({ field }) => (<FormItem><FormLabel>What unique insights, networks, or resources can you contribute beyond capital?</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>)} />

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
