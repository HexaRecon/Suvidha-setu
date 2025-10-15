'use client';

import { useFormContext } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { format } from 'date-fns';
import { schemesMap, districts } from '@/lib/data';


const ReviewItem = ({ label, value }: { label: string, value: string | undefined | null }) => (
    <div className="flex flex-col sm:flex-row sm:justify-between py-3 gap-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium text-right break-words">{value || 'Not Provided'}</p>
    </div>
);

export function ReviewSubmitStep() {
  const { getValues } = useFormContext();
  const values = getValues();

  const getSchemeName = (id: string) => {
    return schemesMap[id] || 'Unknown Scheme';
  }
  
  const getDistrictName = (id: string) => {
      return districts.find(d => d.id === id)?.name || 'Unknown District';
  }

  const firValue = values.firOption === 'upload' 
    ? values.firCopy?.[0]?.name 
    : values.firDescription;
    
  const firLabel = values.firOption === 'upload' ? "FIR Copy" : "FIR Description";

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Review Your Application</h2>
      <p className="text-muted-foreground">
        Please review all the information carefully before submitting.
      </p>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <Card>
            <CardHeader>
                <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
                 <ReviewItem label="Full Name" value={values.fullName} />
                 <Separator/>
                 <ReviewItem label="Aadhaar Number" value={values.aadhaarNumber} />
                 <Separator/>
                 <ReviewItem label="DigiLocker ID" value={values.digiLockerId} />
                 <Separator/>
                 <ReviewItem label="Date of Birth" value={values.dateOfBirth ? format(values.dateOfBirth, 'dd-MM-yyyy') : undefined} />
                 <Separator/>
                 <ReviewItem label="Address" value={values.address} />
                 <Separator/>
                 <ReviewItem label="District" value={getDistrictName(values.districtId)} />
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle>Scheme & Bank Details</CardTitle>
            </CardHeader>
            <CardContent>
                 <ReviewItem label="Scheme" value={getSchemeName(values.schemeId)} />
                 <Separator/>
                 <ReviewItem label="Bank Account" value={values.bankAccount} />
                 <Separator/>
                 <ReviewItem label="IFSC Code" value={values.ifscCode} />
            </CardContent>
        </Card>
         <Card className='md:col-span-2'>
            <CardHeader>
                <CardTitle>Uploaded Documents & Details</CardTitle>
            </CardHeader>
            <CardContent>
                 <ReviewItem label="Caste Certificate" value={values.casteCertificate?.[0]?.name} />
                 <Separator/>
                 <ReviewItem label={firLabel} value={firValue} />
                 <Separator/>
                 <ReviewItem label="Marriage Certificate" value={values.marriageCertificate?.[0]?.name} />
            </CardContent>
        </Card>
      </div>

       <div className="prose prose-sm text-muted-foreground mt-4">
        <p>By submitting this application, you declare that all the information provided is true and correct to the best of your knowledge. You understand that providing false information may lead to rejection of your application and/or legal action.</p>
      </div>
    </div>
  );
}
