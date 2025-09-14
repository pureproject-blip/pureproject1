
'use client';

import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ApplicationLayout } from '@/components/forms/ApplicationLayout';
import { contactSchema } from '@/lib/schemas';
import { ContactInformationFields } from '@/components/forms/ContactInformationFields';
import { useSubmit } from '@/hooks/use-submit';
import { Download } from 'lucide-react';
import Link from 'next/link';

const bookUrl = "https://firebasestorage.googleapis.com/v0/b/pure-4c84b.firebasestorage.app/o/Book%2FBorn%20To%20Connect.pdf?alt=media&token=910846e3-b6b2-4c21-8d78-7040c32b57c6";

const downloadBookSchema = z.object({
  fullName: z.string().min(1, { message: 'Full name is required.' }),
}).merge(contactSchema);

type DownloadBookData = z.infer<typeof downloadBookSchema>;

export default function DownloadBookPage() {
  const form = useForm<DownloadBookData>({
    resolver: zodResolver(downloadBookSchema),
    defaultValues: {
      fullName: '',
      contactPlatform: 'email',
      contactDetails: '',
    },
  });

  const { isSubmitting, submissionState, handleSubmit } = useSubmit<DownloadBookData>({
    collectionName: 'bookDownloads',
    form,
  });

  const successContent = (
    <div className="text-center p-8 flex flex-col items-center">
      <h3 className="text-2xl font-serif font-semibold text-primary">Thank You!</h3>
      <p className="mt-4 text-foreground/80">Your copy of "Born To Connect" is ready for download.</p>
      <Button asChild size="lg" className="mt-8">
        <a href={bookUrl} target="_blank" rel="noopener noreferrer" download="Born To Connect.pdf">
          <Download className="mr-2 h-5 w-5" />
          Download PDF
        </a>
      </Button>
    </div>
  );

  return (
    <ApplicationLayout
      title="Download Born To Connect"
      description={<p>Thank you for your interest in reading Born To Connect. Please share your contact details below to receive a downloadable PDF version of the book.</p>}
      submissionState={submissionState}
      successContent={successContent}
      backLink="/about"
      backLinkText="Back to About Us"
      cardMaxWidth="max-w-xl"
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
          
          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Get Your Copy'}
          </Button>
        </form>
      </Form>
    </ApplicationLayout>
  );
}
