
import * as z from 'zod';

export const contactPlaceholders = {
  email: 'e.g. name@example.com',
  whatsapp: 'e.g. +1234567890',
  telegram: 'e.g. @yourusername',
  instagram: 'e.g. @yourhandle',
  'phone-call': 'e.g. +1234567890',
};

export const profilePlaceholders = {
  linkedin: 'linkedin.com/in/yourprofile',
  website: 'yourwebsite.com',
  instagram: 'instagram.com/yourhandle',
};

const phoneRegex = /^\+\d{1,3}\d{4,14}$/;
const handleRegex = /^@\w{1,30}$/;

export const contactSchema = z.object({
  contactPlatform: z.enum(['email', 'whatsapp', 'telegram', 'instagram', 'phone-call']),
  contactDetails: z.string().min(1, { message: 'Contact details are required.' }),
}).superRefine((data, ctx) => {
  if (data.contactPlatform === 'email') {
    if (!z.string().email().safeParse(data.contactDetails).success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['contactDetails'],
        message: 'Please enter a valid email address.',
      });
    }
  } else if (data.contactPlatform === 'whatsapp' || data.contactPlatform === 'phone-call') {
    if (!phoneRegex.test(data.contactDetails)) {
       ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['contactDetails'],
        message: 'Please use a valid number with country code (e.g., +1234567890).',
      });
    }
  } else if (data.contactPlatform === 'telegram' || data.contactPlatform === 'instagram') {
     if (!handleRegex.test(data.contactDetails)) {
       ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['contactDetails'],
        message: 'Handle must start with @ and be 1-30 characters long.',
      });
    }
  }
});

export const profileSchema = z.object({
  profileLink: z.string().url({ message: 'Please enter a valid URL.' }).min(1, { message: 'Profile link is required.' }),
  profilePlatform: z.enum(['linkedin', 'website', 'instagram']),
});

export const atLeastOneCheckbox = z.array(z.string()).refine((value) => value.some((item) => item), {
  message: "You have to select at least one item.",
});

export const atLeastTwoCheckboxes = z.array(z.string()).min(2, "Please select at least two options.");
