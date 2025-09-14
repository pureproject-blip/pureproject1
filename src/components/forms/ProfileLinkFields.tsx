
import React from 'react';
import { Control, FieldValues, UseFormWatch } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { profilePlaceholders } from '@/lib/schemas';
import { cn } from '@/lib/utils';

interface ProfileLinkFieldsProps<T extends FieldValues> {
  control: Control<T>;
  watch: UseFormWatch<T>;
  variant?: 'stacked' | 'grid';
}

export function ProfileLinkFields<T extends FieldValues>({
  control,
  watch,
  variant = 'grid',
}: ProfileLinkFieldsProps<T>) {
  const profilePlatform = watch('profilePlatform');

  return (
    <div>
      <FormLabel>Professional Profile</FormLabel>
      <div className={cn(
        "mt-2",
        variant === 'grid' && "grid grid-cols-1 md:grid-cols-2 gap-4",
        variant === 'stacked' && "space-y-2"
      )}>
        <FormField
          control={control}
          name="profilePlatform"
          render={({ field }) => (
            <FormItem>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a platform" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="website">Personal Website</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="profileLink"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder={profilePlaceholders[profilePlatform as keyof typeof profilePlaceholders]} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
