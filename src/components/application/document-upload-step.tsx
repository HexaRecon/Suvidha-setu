
'use client';

import { useFormContext, useWatch } from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { UploadCloud } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Textarea } from '../ui/textarea';


const FileUploadInput = ({ field, label, description }: { field: any, label: string, description: string }) => (
    <FormItem>
        <FormLabel>{label}</FormLabel>
        <FormControl>
            <div className="relative flex items-center justify-center w-full">
                <label htmlFor={field.name} className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground">
                           {field.value?.[0]?.name ? (
                                <span className="font-semibold text-primary">{field.value[0].name}</span>
                           ) : (
                            <>
                             <span className="font-semibold">Click to upload</span> or drag and drop
                            </>
                           )}
                        </p>
                        <p className="text-xs text-muted-foreground">PDF, PNG, JPG (MAX. 5MB)</p>
                    </div>
                    <Input id={field.name} type="file" className="hidden" onChange={(e) => field.onChange(e.target.files)} />
                </label>
            </div> 
        </FormControl>
        <FormDescription>{description}</FormDescription>
        <FormMessage />
    </FormItem>
)

export function DocumentUploadStep() {
  const { control } = useFormContext();
  const firOption = useWatch({ control, name: 'firOption' });


  return (
    <div className="space-y-6">
       <h2 className="text-xl font-semibold">Document Upload</h2>
       <p className="text-muted-foreground">Please upload the required documents for the selected scheme. Ensure they are clear and legible.</p>

        <FormField
            control={control}
            name="casteCertificate"
            render={({ field }) => <FileUploadInput field={field} label="Caste Certificate" description="Required for caste-based schemes." /> }
        />
        
        <FormField
            control={control}
            name="firOption"
            render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>First Information Report (FIR)</FormLabel>
                    <FormDescription>
                        If you have a copy of the FIR, please upload it. Otherwise, you can describe the incident.
                    </FormDescription>
                    <FormControl>
                        <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                        >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                            <RadioGroupItem value="upload" />
                            </FormControl>
                            <FormLabel className="font-normal">
                            Upload FIR Copy
                            </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                            <RadioGroupItem value="describe" />
                            </FormControl>
                            <FormLabel className="font-normal">
                             Describe Incident Instead
                            </FormLabel>
                        </FormItem>
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />

        {firOption === 'upload' && (
            <FormField
                control={control}
                name="firCopy"
                render={({ field }) => <FileUploadInput field={field} label="FIR Document" description="Required for PCR/PoA Act compensation." /> }
            />
        )}

        {firOption === 'describe' && (
            <FormField
                control={control}
                name="firDescription"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Incident Description</FormLabel>
                    <FormControl>
                    <Textarea
                        placeholder="Please describe the incident in detail, including date, time, location, and what happened."
                        rows={8}
                        {...field}
                    />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        )}
         
         <FormField
            control={control}
            name="marriageCertificate"
            render={({ field }) => <FileUploadInput field={field} label="Marriage Certificate" description="Required for Inter-Caste Marriage Incentive scheme." /> }
        />
    </div>
  );
}
