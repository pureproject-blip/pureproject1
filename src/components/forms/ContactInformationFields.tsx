
import React from 'react';
import type { Control, FieldValues, UseFormWatch } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { contactPlaceholders } from '@/lib/schemas';

interface ContactInformationFieldsProps<T extends FieldValues> {
  control: Control<T>;
  watch: UseFormWatch<T>;
  variant?: 'stacked' | 'grid';
  children?: React.ReactNode;
}

export function ContactInformationFields<T extends FieldValues>({
  control,
  watch,
  variant = 'grid',
  children
}: ContactInformationFieldsProps<T>) {
  const contactPlatform = watch('contactPlatform');

  const contactPlatformSelector = children || (
     <FormField
        control={control}
        name="contactPlatform"
        render={({ field }) => (
          <FormItem>
            {variant !== 'stacked' && <FormLabel>Preferred Contact</FormLabel>}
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
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="phone-call">Phone Call</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
  );
  
  const contactDetailsInput = (
    <FormField
      control={control}
      name="contactDetails"
      render={({ field }) => (
        <FormItem>
          {variant !== 'stacked' && <FormLabel>Contact Details</FormLabel>}
          <FormControl>
            <Input placeholder={contactPlaceholders[contactPlatform as keyof typeof contactPlaceholders] || 'e.g. your contact info'} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  if (variant === 'stacked') {
    return (
       <div>
        <FormLabel>Contact Information</FormLabel>
        <div className="space-y-2 mt-2">
           {contactPlatformSelector}
           {contactDetailsInput}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <p className="font-medium text-sm">Contact Information</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contactPlatformSelector}
        {contactDetailsInput}
      </div>
    </div>
  );
}
