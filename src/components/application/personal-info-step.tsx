'use client';

import { useFormContext } from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CalendarIcon, CheckCircle } from 'lucide-react';
import { format, parse, isValid } from 'date-fns';
import { Calendar } from '../ui/calendar';
import { Textarea } from '../ui/textarea';
import { useState, useEffect } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { districts } from '@/lib/data';

export function PersonalInfoStep() {
  const { control } = useFormContext();
  const [isAadhaarVerified, setIsAadhaarVerified] = useState(false);
  const [isDigiLockerVerified, setIsDigiLockerVerified] = useState(false);

  const handleVerify = (verifier: 'aadhaar' | 'digilocker') => {
    // In a real app, this would call a backend service.
    // For now, we simulate a successful verification after a short delay.
    setTimeout(() => {
      if (verifier === 'aadhaar') setIsAadhaarVerified(true);
      if (verifier === 'digilocker') setIsDigiLockerVerified(true);
    }, 1000);
  };

  return (
    <div className="space-y-6">
       <h2 className="text-xl font-semibold">Personal Information</h2>
       <p className="text-muted-foreground">Please provide your personal details as per your official documents.</p>
      <FormField
        control={control}
        name="fullName"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Full Name</FormLabel>
            <FormControl>
              <Input placeholder="Enter your full name" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={control}
        name="aadhaarNumber"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Aadhaar Number</FormLabel>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <FormControl>
                    <Input placeholder="Enter 12-digit Aadhaar number" {...field} disabled={isAadhaarVerified} />
                </FormControl>
                {isAadhaarVerified ? (
                    <div className="flex items-center text-green-600 shrink-0">
                        <CheckCircle className="mr-2 h-5 w-5" />
                        <span>Verified</span>
                    </div>
                ) : (
                    <Button type="button" variant="outline" onClick={() => handleVerify('aadhaar')} className="w-full sm:w-auto">Verify</Button>
                )}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={control}
        name="digiLockerId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>DigiLocker ID (Optional)</FormLabel>
             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                <FormControl>
                    <Input placeholder="Enter your DigiLocker ID" {...field} disabled={isDigiLockerVerified} />
                </FormControl>
                 {isDigiLockerVerified ? (
                    <div className="flex items-center text-green-600 shrink-0">
                        <CheckCircle className="mr-2 h-5 w-5" />
                        <span>Verified</span>
                    </div>
                ) : (
                    <Button type="button" variant="outline" onClick={() => handleVerify('digilocker')} disabled={!field.value} className="w-full sm:w-auto">Verify</Button>
                )}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
          control={control}
          name="dateOfBirth"
          render={({ field }) => {
                const [inputValue, setInputValue] = useState(field.value ? format(field.value, 'dd-MM-yyyy') : "");

                useEffect(() => {
                    if (field.value) {
                        setInputValue(format(field.value, 'dd-MM-yyyy'));
                    } else {
                        setInputValue("");
                    }
                }, [field.value]);
                
                const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    const value = e.target.value;
                    setInputValue(value);
                     // Only update form state if the date is valid and complete
                    if (value.length === 10) {
                        const parsedDate = parse(value, 'dd-MM-yyyy', new Date());
                        if (isValid(parsedDate)) {
                            field.onChange(parsedDate);
                        }
                    }
                };

            return (
                <FormItem className="flex flex-col">
                <FormLabel>Date of Birth</FormLabel>
                <Popover>
                    <PopoverTrigger asChild>
                    <FormControl>
                        <div className="relative">
                            <Input
                                value={inputValue}
                                onChange={handleInputChange}
                                placeholder="e.g., 11-11-2000"
                                className="w-full pr-10"
                            />
                            <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
                        </div>
                    </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                            field.onChange(date);
                             if (date) {
                                setInputValue(format(date, 'dd-MM-yyyy'));
                            }
                        }}
                        disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                        captionLayout="dropdown-buttons"
                        fromYear={1900}
                        toYear={new Date().getFullYear()}
                    />
                    </PopoverContent>
                </Popover>
                <FormMessage />
                </FormItem>
            );
        }}
        />
      <FormField
        control={control}
        name="address"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Full Residential Address</FormLabel>
            <FormControl>
              <Textarea
                placeholder="Enter your complete address"
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="districtId"
        render={({ field }) => (
            <FormItem>
                <FormLabel>District</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your district" />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {districts.map((district) => (
                            <SelectItem key={district.id} value={district.id}>
                                {district.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )}
        />
    </div>
  );
}
