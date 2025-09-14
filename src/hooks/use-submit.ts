
'use client';

import { useState } from 'react';
import { UseFormReturn, FieldValues } from 'react-hook-form';
import { useToast } from '@/hooks/use-toast';

interface UseSubmitOptions<T extends FieldValues> {
  collectionName: string;
  form: UseFormReturn<T>;
  onSuccess?: () => void;
}

export function useSubmit<T extends FieldValues>({ collectionName, form, onSuccess }: UseSubmitOptions<T>) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<'idle' | 'success' | 'error'>('idle');
  const { toast } = useToast();

  const handleSubmit = form.handleSubmit(async (data: T) => {
    setIsSubmitting(true);
    setSubmissionState('idle');

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collectionName, ...data }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.details || result.error || 'Form submission failed');

      setSubmissionState('success');
      form.reset();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      setSubmissionState('error');
      console.error("Error submitting form: ", error);
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: error instanceof Error ? error.message : "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  });

  return { isSubmitting, submissionState, handleSubmit, setSubmissionState };
}
