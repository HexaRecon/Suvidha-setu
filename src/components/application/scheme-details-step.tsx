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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { availableSchemes } from '@/lib/data';
import { Check, Info } from 'lucide-react';
import { Separator } from '../ui/separator';


const SchemeInfoDetails = ({ schemeId }: { schemeId: string }) => {
    const selectedScheme = availableSchemes.find(s => s.id === schemeId);

    if (!selectedScheme) {
        return null;
    }

    return (
        <Card className="mt-6 bg-secondary/50 border-primary/20">
            <CardHeader>
                <CardTitle className="flex items-start gap-3">
                    <Info className="h-6 w-6 mt-1 text-primary shrink-0" />
                    <div>
                        {selectedScheme.name}
                        <CardDescription className="mt-1">Here are the key details for this scheme.</CardDescription>
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold text-foreground">Purpose</h3>
                    <p className="text-sm text-muted-foreground">{selectedScheme.purpose}</p>
                </div>
                 <Separator/>
                <div>
                    <h3 className="font-semibold text-foreground">Eligibility</h3>
                    <p className="text-sm text-muted-foreground">{selectedScheme.eligibility}</p>
                </div>
                 <Separator/>
                 {selectedScheme.documentsRequired.length > 0 && (
                    <div>
                        <h3 className="font-semibold text-foreground">Required Documents</h3>
                        <ul className="mt-2 space-y-1">
                        {selectedScheme.documentsRequired.map((doc) => (
                            <li key={doc} className="flex items-center text-sm text-muted-foreground">
                                <Check className="h-4 w-4 mr-2 text-green-500" />
                                {doc}
                            </li>
                        ))}
                        </ul>
                    </div>
                 )}
                 <Separator/>
                <div>
                    <h3 className="font-semibold text-foreground">Notes & Sources</h3>
                    <p className="text-sm text-muted-foreground">{selectedScheme.notes}</p>
                </div>
            </CardContent>
        </Card>
    );
};


export function SchemeDetailsStep() {
  const { control } = useFormContext();
  const selectedSchemeId = useWatch({
    control,
    name: 'schemeId',
  });

  return (
    <div className="space-y-6">
        <h2 className="text-xl font-semibold">Scheme & Bank Details</h2>
       <p className="text-muted-foreground">Select the scheme you are applying for and provide your bank account details for DBT.</p>

      <FormField
        control={control}
        name="schemeId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Select Scheme</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select a scheme" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {availableSchemes.map((scheme) => (
                  <SelectItem key={scheme.id} value={scheme.id}>
                    {scheme.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {selectedSchemeId && <SchemeInfoDetails schemeId={selectedSchemeId} />}


       <FormField
        control={control}
        name="bankAccount"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Bank Account Number</FormLabel>
            <FormControl>
              <Input placeholder="Enter your bank account number" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={control}
        name="ifscCode"
        render={({ field }) => (
          <FormItem>
            <FormLabel>IFSC Code</FormLabel>
            <FormControl>
              <Input placeholder="Enter your bank's IFSC code" {...field} />
            </FormControl>
             <FormDescription>
              We will validate this with the bank.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
