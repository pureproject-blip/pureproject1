
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useSubmit } from '@/hooks/use-submit';

const formSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
  message: z.string().min(1, { message: 'Message is required.' }),
});

type FormData = z.infer<typeof formSchema>;

export default function TestFormPage() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      message: '',
    },
  });

  const { isSubmitting, submissionState, handleSubmit } = useSubmit<FormData>({
    collectionName: 'testSubmissions',
    form,
  });

  const handleReset = () => {
    form.reset();
    const { setSubmissionState } = useSubmit({ collectionName: 'testSubmissions', form });
  };
  
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-serif">Firebase Test Form</CardTitle>
          <CardDescription className="text-md">
            Use this form to verify that submissions are being saved to the Firestore database.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submissionState === 'success' ? (
            <div className="text-center p-8">
              <h3 className="text-2xl font-serif font-semibold text-primary">Success!</h3>
              <p className="mt-4 text-foreground/80">
                Your data was submitted successfully. Please check the `testSubmissions` collection in your Firestore database via the Submissions page.
              </p>
              <Button onClick={() => window.location.reload()} className="mt-6">
                Submit Another
              </Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter a test message..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit to Firebase'}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
