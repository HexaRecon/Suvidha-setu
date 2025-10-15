
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { districts } from '@/lib/data';
import { usePathname } from 'next/navigation';

// Fake data for logged-in users
const fakeProfiles: Record<string, any> = {
  coordinator: {
    id: 'user-coord-1',
    name: 'Anjali Sharma',
    email: 'anjali.sharma@suvidhasetu.gov.in',
    role: 'coordinator',
    districtId: 'chennai',
    phoneNumber: '9876543210',
    address: '123 Government Quarters, Saidapet, Chennai - 600015',
  },
  admin: {
    id: 'user-admin-1',
    name: 'Admin User',
    email: 'admin@suvidhasetu.gov.in',
    role: 'admin',
    phoneNumber: '9998887770',
    address: 'Secretariat Building, Fort St. George, Chennai - 600009',
  },
  auditor: {
    id: 'user-auditor-1',
    name: 'Auditor User',
    email: 'auditor@suvidhasetu.gov.in',
    role: 'auditor',
    phoneNumber: '9778889990',
    address: 'AGS Office Complex, Teynampet, Chennai - 600018',
  }
};


export default function ProfilePage() {
  const { toast } = useToast();
  const pathname = usePathname();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [localData, setLocalData] = useState<any | null>(null);

  const role = pathname.split('/')[2] || 'beneficiary';
  const dashboardPath = `/dashboard/${role}`;
  const profileData = fakeProfiles[role] || fakeProfiles.coordinator; // Fallback

  useEffect(() => {
    // Simulate fetching data
    const timer = setTimeout(() => {
        setLocalData({ ...profileData });
        setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [profileData]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!localData) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'User data is not available. Please try again.',
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate saving data
    setTimeout(() => {
        toast({
            title: 'Profile Saved!',
            description: 'Your details have been successfully saved.',
        });
        setIsSubmitting(false);
    }, 1000);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { id, value } = e.target;
      setLocalData((prev: any) => ({ ...prev, [id]: value }));
  }

  const getDistrictName = (id: string) => {
      return districts.find(d => d.id === id)?.name || 'Unknown District';
  }


  if (isLoading || !localData) {
    return (
        <div className="space-y-8 animate-pulse">
            <div>
                 <Skeleton className="h-10 w-48" />
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-4 w-2/3" />
                </CardHeader>
                <CardContent className="space-y-6 max-w-lg">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <Skeleton className="h-10 w-32 mt-4" />
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <Button variant="outline" asChild>
          <Link href={dashboardPath}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>View and edit your personal information.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={localData.name || ''}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={localData.email || ''}
                disabled
                placeholder="your.email@example.com"
              />
            </div>

             <div>
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                value={localData.role || ''}
                disabled
                className="capitalize"
              />
            </div>

            {localData.role === 'coordinator' && (
                <div>
                  <Label htmlFor="district">District</Label>
                  <Input
                    id="district"
                    value={getDistrictName(localData.districtId) || ''}
                    disabled
                  />
                </div>
            )}
            
            <div>
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                value={localData.phoneNumber || ''}
                onChange={handleInputChange}
                placeholder="10-digit mobile number"
                maxLength={10}
              />
            </div>

             <div>
              <Label htmlFor="address">Work Address</Label>
              <Textarea
                id="address"
                value={localData.address || ''}
                onChange={handleInputChange}
                placeholder="Enter your work address"
              />
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

    
