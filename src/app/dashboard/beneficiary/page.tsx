
'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { availableSchemes, schemesMap } from '@/lib/data';
import { ArrowRight, PlusCircle, MessageSquareWarning, ArrowRightCircle, Clock, CheckCircle2, Landmark, FileText, CircleAlert, CircleCheck, CircleX, ArrowLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import React, { useState, useEffect } from 'react';

const statusConfig: { [key: string]: { icon: LucideIcon; color: string; bg: string } } = {
    Pending: { icon: Clock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/50' },
    'Pending Admin Approval': { icon: Clock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/50' },
    Approved: { icon: CheckCircle2, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/50' },
    Rejected: { icon: CircleX, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/50' },
};

const getStatusDisplay = (status: string) => {
    return statusConfig[status] || { icon: CircleAlert, color: 'text-muted-foreground', bg: 'bg-muted' };
};

const fakeApplications = [
    { id: 'app1', schemeId: 'scheme-poa-rules', applicationDate: '2024-07-20T10:00:00Z', status: 'Approved', fraudRiskScore: 20 },
    { id: 'app2', schemeId: 'scheme-inter-caste', applicationDate: '2024-07-28T14:30:00Z', status: 'Pending', fraudRiskScore: 45 },
    { id: 'app3', schemeId: 'scheme-victim-compensation-general', applicationDate: '2024-06-15T09:00:00Z', status: 'Rejected', fraudRiskScore: 80 },
];

const fakeGrievances = [
    { id: 'gr1', description: 'My application has been pending for too long.'},
];

export default function BeneficiaryDashboard() {
  const [applications, setApplications] = useState(fakeApplications);
  const [grievances, setGrievances] = useState(fakeGrievances);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const dashboardStats = React.useMemo(() => {
    const pendingCount = applications.filter(app => app.status === 'Pending' || app.status === 'Pending Admin Approval').length;
    const verifiedCount = applications.filter(app => app.status === 'Approved').length;
    const totalDisbursed = applications
        .filter(app => app.status === 'Approved')
        .reduce((sum, app) => sum + (app.fraudRiskScore * 100 || 0), 0); // Mock amount logic

    return {
        pendingCount: String(pendingCount),
        verifiedCount: String(verifiedCount),
        totalDisbursed: `₹ ${totalDisbursed.toLocaleString('en-IN')}`,
        grievancesCount: String(grievances.length),
    };
  }, [applications, grievances]);

  const stats = [
      { name: 'Pending Applications', value: dashboardStats.pendingCount, icon: Clock },
      { name: 'Verified Applications', value: dashboardStats.verifiedCount, icon: CheckCircle2 },
      { name: 'Funds Disbursed', value: dashboardStats.totalDisbursed, icon: Landmark },
      { name: 'Grievances Raised', value: dashboardStats.grievancesCount, icon: FileText },
  ];


  const getSchemeName = (id: string) => schemesMap[id] || 'Unknown Scheme';

  return (
    <div className="space-y-8">
        <div>
            <Button variant="outline" asChild>
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
        </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon as LucideIcon;
          return (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{stat.value}</div>}
              </CardContent>
            </Card>
          );
        })}
      </div>

       <div className="grid grid-cols-1 gap-8">
         <Card>
            <CardHeader>
                <CardTitle>Available Schemes</CardTitle>
                <CardDescription>
                Explore and apply for schemes you are eligible for.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {availableSchemes.map((scheme, index) => (
                    <React.Fragment key={scheme.id}>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="flex-1">
                                <h3 className="font-semibold">{scheme.name}</h3>
                                <p className="text-sm text-muted-foreground">{scheme.description}</p>
                            </div>
                            <Button asChild className="shrink-0 w-full sm:w-auto">
                                <Link href="/dashboard/beneficiary/apply">
                                    Apply Now <ArrowRightCircle className="ml-2 h-4 w-4"/>
                                </Link>
                            </Button>
                        </div>
                        {index < availableSchemes.length - 1 && <Separator />}
                    </React.Fragment>
                ))}
            </CardContent>
         </Card>
       </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>My Applications & Fund History</CardTitle>
            <CardDescription>
              Track the status of your submitted applications and fund receipts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scheme</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-28" /></TableCell>
                      </TableRow>
                    ))
                  ) : applications && applications.length > 0 ? (
                    applications.map((item) => {
                      const { icon: Icon, color, bg } = getStatusDisplay(item.status);
                      return (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium whitespace-nowrap">{getSchemeName(item.schemeId)}</TableCell>
                            <TableCell className="whitespace-nowrap">{format(new Date(item.applicationDate), 'PPP')}</TableCell>
                            <TableCell className="text-right whitespace-nowrap">
                                {item.status === 'Approved' ? `₹ ${(item.fraudRiskScore * 100).toLocaleString('en-IN')}` : 'N/A'}
                            </TableCell>
                            <TableCell>
                            <div className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${color} ${bg}`}>
                                <Icon className="h-3.5 w-3.5" />
                                {item.status}
                            </div>
                            </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                      <TableRow>
                          <TableCell colSpan={4} className="text-center h-24">
                              You have not submitted any applications yet.
                          </TableCell>
                      </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="flex h-full flex-col">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
              <CardDescription>
                Start a new application or raise a concern.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-end gap-4">
              <Button size="lg" className="w-full" asChild>
                <Link href="/dashboard/beneficiary/apply">
                  <PlusCircle />
                  Apply for New Scheme
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full" asChild>
                <Link href="/dashboard/beneficiary/grievance">
                    <MessageSquareWarning />
                    Submit a Grievance
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
