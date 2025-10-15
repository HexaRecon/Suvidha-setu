
'use client';

import { useState } from 'react';
import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Stepper } from '@/components/stepper';
import { PersonalInfoStep } from '@/components/application/personal-info-step';
import { SchemeDetailsStep } from '@/components/application/scheme-details-step';
import { DocumentUploadStep } from '@/components/application/document-upload-step';
import { ReviewSubmitStep } from '@/components/application/review-submit-step';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useUser, useFirestore, useAuth, errorEmitter, FirestorePermissionError } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, UserX } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  fullName: z.string().min(2, 'Full name is required.'),
  aadhaarNumber: z.string().regex(/^[2-9]{1}[0-9]{11}$/, 'Enter a valid 12-digit Aadhaar number.'),
  digiLockerId: z.string().optional(),
  dateOfBirth: z.date({ required_error: 'Date of birth is required.' }),
  address: z.string().min(5, 'Address is required.'),
  districtId: z.string().min(1, 'Please select your district.'),
  schemeId: z.string().min(1, 'Please select a scheme.'),
  bankAccount: z.string().regex(/^\d{9,18}$/, 'Enter a valid bank account number.'),
  ifscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Enter a valid IFSC code.'),
  casteCertificate: z.any().optional(),
  firOption: z.enum(['upload', 'describe']).optional(),
  firCopy: z.any().optional(),
  firDescription: z.string().optional(),
  marriageCertificate: z.any().optional(),
}).superRefine((data, ctx) => {
    if (data.firOption === 'describe' && (!data.firDescription || data.firDescription.length < 20)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Please provide a description of at least 20 characters.',
            path: ['firDescription'],
        });
    }
    if (data.firOption === 'upload' && !data.firCopy) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Please upload a copy of the FIR.',
            path: ['firCopy'],
        });
    }
});

export type ApplicationFormValues = z.infer<typeof formSchema>;

const steps = [
  { id: '01', name: 'Personal Information', fields: ['fullName', 'aadhaarNumber', 'digiLockerId', 'dateOfBirth', 'address', 'districtId'] },
  { id: '02', name: 'Scheme Details', fields: ['schemeId', 'bankAccount', 'ifscCode'] },
  { id: '03', name: 'Document Upload', fields: ['casteCertificate', 'firOption', 'firCopy', 'firDescription', 'marriageCertificate'] },
  { id: '04', name: 'Review & Submit' },
];

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  
  // Use auth.currentUser for reliable user detection
  const currentUser = auth?.currentUser;

  const methods = useForm<ApplicationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      aadhaarNumber: '',
      digiLockerId: '',
      address: '',
      districtId: '',
      schemeId: '',
      bankAccount: '',
      ifscCode: '',
      firOption: 'upload',
      firDescription: '',
    },
  });

  const { handleSubmit, trigger } = methods;

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as (keyof ApplicationFormValues)[]);

    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: ApplicationFormValues) => {
    if (!currentUser || !firestore) {
      toast({ variant: 'destructive', title: 'Error', description: 'Authentication context is not available. Please try logging in again.' });
      return;
    }
    
    setIsSubmitting(true);

    const applicationData = {
        beneficiaryId: currentUser.uid,
        schemeId: data.schemeId,
        applicationDate: new Date().toISOString(),
        status: 'Pending',
        fraudRiskScore: Math.floor(Math.random() * 100),
        beneficiaryDetails: {
          name: data.fullName,
          aadhaarNumber: data.aadhaarNumber,
          digiLockerId: data.digiLockerId || '',
          dateOfBirth: data.dateOfBirth ? data.dateOfBirth.toISOString() : null,
          address: data.address,
          districtId: data.districtId,
        },
        bankDetails: {
            accountNumber: data.bankAccount,
            ifsc: data.ifscCode
        },
        incidentDetails: {
            firOption: data.firOption || 'upload',
            firDescription: data.firDescription || '',
        }
    };
    
    const applicationsCollectionRef = collection(firestore, 'applications');
    
    addDoc(applicationsCollectionRef, applicationData)
        .then(() => {
            toast({
                title: 'Application Submitted!',
                description: 'Your application has been successfully submitted for review.',
            });
            router.push('/dashboard/beneficiary');
        })
        .catch(error => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: applicationsCollectionRef.path,
                operation: 'create',
                requestResourceData: applicationData
            }));
        })
        .finally(() => {
            setIsSubmitting(false);
        });
  };

  if (!currentUser && !auth) {
      return (
          <div className="space-y-8 animate-pulse">
              <div className="flex justify-between items-center">
                <Skeleton className="h-10 w-48" />
              </div>
              <Card>
                  <CardHeader>
                      <Skeleton className="h-8 w-1/2" />
                  </CardHeader>
                  <CardContent>
                      <Skeleton className="h-12 w-full" />
                  </CardContent>
              </Card>
              <Card>
                 <CardContent className="pt-6">
                    <div className="space-y-6">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                 </CardContent>
              </Card>
          </div>
      );
  }

  if (!currentUser) {
    return (
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <UserX className="h-6 w-6" />
          </div>
          <CardTitle>Authentication Required</CardTitle>
          <CardDescription>
            You must be logged in to create an application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/login">Go to Login</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }


  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <Button variant="outline" asChild>
          <Link href="/dashboard/beneficiary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>New Scheme Application</CardTitle>
          </CardHeader>
          <CardContent>
            <Stepper currentStep={currentStep} steps={steps.map(s => s.name)} />
          </CardContent>
      </Card>
      
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)}>
            <Card>
                <CardContent className="pt-6">
                    {currentStep === 0 && <PersonalInfoStep />}
                    {currentStep === 1 && <SchemeDetailsStep />}
                    {currentStep === 2 && <DocumentUploadStep />}
                    {currentStep === 3 && <ReviewSubmitStep />}
                </CardContent>
            </Card>

            <div className="mt-8 flex justify-between">
                <div>
                {currentStep > 0 && (
                    <Button type="button" onClick={prevStep} variant="outline" disabled={isSubmitting}>
                    Back
                    </Button>
                )}
                </div>
                <div>
                {currentStep < steps.length - 1 && (
                    <Button type="button" onClick={nextStep} disabled={isSubmitting}>
                    Next Step
                    </Button>
                )}
                {currentStep === steps.length - 1 && (
                    <Button type="submit" disabled={isSubmitting || isUserLoading}>
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </Button>
                )}
                </div>
            </div>
        </form>
      </FormProvider>
    </div>
  );
}
