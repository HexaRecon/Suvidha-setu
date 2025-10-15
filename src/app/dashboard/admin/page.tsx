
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
import { Badge } from '@/components/ui/badge';
import { districts, schemesMap } from '@/lib/data';
import { MoreHorizontal, PlusCircle, Users, Landmark, Clock, Shield, Check, X, ShieldAlert, FileClock, CheckCircle2, BarChart2, Eye, FileText, Loader2, Banknote, IndianRupee, PieChart, ArrowLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { UserCreationForm } from '@/components/user-creation-form';
import { useState, useMemo, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { subDays, format, formatDistanceToNow } from 'date-fns';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Pie, Cell } from "recharts";
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';


const chartConfig = {
  pending: { label: "Pending", color: "hsl(var(--muted-foreground))" },
  approved: { label: "Approved", color: "hsl(var(--primary))" },
  rejected: { label: "Rejected", color: "hsl(var(--destructive))" },
};

const fakeCoordinators = [
    { id: 'coord1', name: 'Anjali Sharma', districtId: 'chennai' },
    { id: 'coord2', name: 'Rajesh Kumar', districtId: 'coimbatore' },
    { id: 'coord3', name: 'Sunita Patil', districtId: 'madurai' },
    { id: 'coord4', name: 'Vijay Singh', districtId: 'tiruchirappalli' },
    { id: 'coord5', name: 'Deepa Iyer', districtId: 'salem' },
    { id: 'coord6', name: 'Manoj Reddy', districtId: 'chennai'},
    { id: 'coord7', name: 'Kavitha Rao', districtId: 'coimbatore'},
];

const initialApplications = [
    { id: 'app-admin-1', status: 'Disbursed', fraudRiskScore: 10, amount: 1000, beneficiaryDetails: { name: 'Meena', aadhaarNumber: '111222333444', dateOfBirth: '1990-01-01', address: '123 Main St, Chennai' }, applicationDate: subDays(new Date(), 1).toISOString(), schemeId: 'scheme-poa-rules', bankDetails: { accountNumber: '1234567890', ifscCode: 'HDFC0001234' }, documents: { casteCertificate: 'caste.pdf' } },
    { id: 'app-admin-2', status: 'Pending Admin Approval', fraudRiskScore: 80, amount: 8000, beneficiaryDetails: { name: 'Ravi', aadhaarNumber: '222333444555', dateOfBirth: '1985-05-10', address: '456 Park Ave, Coimbatore' }, applicationDate: subDays(new Date(), 2).toISOString(), schemeId: 'scheme-inter-caste', bankDetails: { accountNumber: '0987654321', ifscCode: 'ICIC0005678' }, documents: { marriageCertificate: 'marriage.pdf' } },
    { id: 'app-admin-3', status: 'Pending Admin Approval', fraudRiskScore: 40, amount: 4000, beneficiaryDetails: { name: 'Priya', aadhaarNumber: '333444555666', dateOfBirth: '1995-11-20', address: '789 Beach Rd, Madurai' }, applicationDate: subDays(new Date(), 0).toISOString(), schemeId: 'scheme-victim-compensation-general', bankDetails: { accountNumber: '1122334455', ifscCode: 'SBIN0001234' }, documents: { firCopy: 'fir.pdf' } },
    { id: 'app-admin-4', status: 'Rejected', fraudRiskScore: 95, amount: 9500, beneficiaryDetails: { name: 'Amit', aadhaarNumber: '444555666777', dateOfBirth: '1982-02-15', address: '101 Cross St, Chennai' }, applicationDate: subDays(new Date(), 3).toISOString(), schemeId: 'scheme-poa-rules', bankDetails: { accountNumber: '2233445566', ifscCode: 'AXIS0009876' }, documents: {} },
    { id: 'app-admin-5', status: 'Disbursed', fraudRiskScore: 15, amount: 1500, beneficiaryDetails: { name: 'Geeta', aadhaarNumber: '555666777888', dateOfBirth: '1998-07-25', address: '222 Lakeview, Chennai' }, applicationDate: subDays(new Date(), 4).toISOString(), schemeId: 'scheme-inter-caste', bankDetails: { accountNumber: '3344556677', ifscCode: 'PUNB0001122' }, documents: { marriageCertificate: 'marriage.pdf' } },
    { id: 'app-admin-6', status: 'Rejected', fraudRiskScore: 70, amount: 7000, beneficiaryDetails: { name: 'Sanjay', aadhaarNumber: '666777888999', dateOfBirth: '1979-09-30', address: '333 Hilltop, Coimbatore' }, applicationDate: subDays(new Date(), 1).toISOString(), schemeId: 'scheme-victim-compensation-general', bankDetails: { accountNumber: '4455667788', ifscCode: 'BARB0DBCHEN' }, documents: {} },
    { id: 'app-admin-7', status: 'Disbursed', fraudRiskScore: 25, amount: 2500, beneficiaryDetails: { name: 'Deepa', aadhaarNumber: '777888999000', dateOfBirth: '1993-04-05', address: '444 River Rd, Madurai' }, applicationDate: subDays(new Date(), 5).toISOString(), schemeId: 'scheme-poa-rules', bankDetails: { accountNumber: '5566778899', ifscCode: 'UTIB0001234' }, documents: { casteCertificate: 'caste.pdf' } },
    { id: 'app-admin-8', status: 'Pending', fraudRiskScore: 30, amount: 3000, beneficiaryDetails: { name: 'Vijay', aadhaarNumber: '888999000111', dateOfBirth: '1987-12-12', address: '555 Central, Chennai' }, applicationDate: subDays(new Date(), 0).toISOString(), schemeId: 'scheme-inter-caste', bankDetails: { accountNumber: '6677889900', ifscCode: 'IDIB000C080' }, documents: {} },
    { id: 'app-admin-9', status: 'Pending Admin Approval', fraudRiskScore: 65, amount: 6500, beneficiaryDetails: { name: 'Karthik', aadhaarNumber: '999000111222', dateOfBirth: '1991-06-06', address: '666 South St, Salem' }, applicationDate: subDays(new Date(), 1).toISOString(), schemeId: 'scheme-pcr-central-assistance', bankDetails: { accountNumber: '7788990011', ifscCode: 'CNRB0001234' }, documents: { firCopy: 'fir.pdf' } },
    { id: 'app-admin-10', status: 'Disbursed', fraudRiskScore: 5, amount: 500, beneficiaryDetails: { name: 'Pooja', aadhaarNumber: '000111222333', dateOfBirth: '2000-01-01', address: '777 West St, Tiruchirappalli' }, applicationDate: subDays(new Date(), 6).toISOString(), schemeId: 'scheme-victim-compensation-general', bankDetails: { accountNumber: '8899001122', ifscCode: 'IOBA0001234' }, documents: {} },
];

type Application = typeof initialApplications[0];

const DetailItem = ({ label, value, className }: { label: string, value: string | number | undefined | null, className?: string }) => (
    <div className={cn("grid grid-cols-3 gap-2 py-2", className)}>
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="col-span-2 text-sm font-medium">{value || 'N/A'}</dd>
    </div>
);

const DocumentItem = ({ label, value }: { label: string, value: string | undefined }) => (
    value ? (
        <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{label}</span>
                <span className="text-sm text-muted-foreground">({value})</span>
            </div>
            <Button variant="link" size="sm" className="h-auto p-0" asChild>
                <a href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" target="_blank" rel="noopener noreferrer">
                    View
                </a>
            </Button>
        </div>
    ) : null
);


export default function AdminDashboard() {
  const [isUserCreationDialogOpen, setIsUserCreationDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [newFlags, setNewFlags] = useState(0);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  const [coordinators] = useState(fakeCoordinators);
  const [allApplications, setAllApplications] = useState(initialApplications);

  const [financeTotals, setFinanceTotals] = useState({
      totalAllocated: 5000000,
      totalDisbursed: 0,
      totalCount: 0
  });

  useEffect(() => {
    const alreadyDisbursed = initialApplications
        .filter(app => app.status === 'Disbursed')
        .reduce((acc, app) => acc + (app.amount || 0), 0);
    const alreadyDisbursedCount = initialApplications.filter(app => app.status === 'Disbursed').length;

    setFinanceTotals(prev => ({
        ...prev,
        totalDisbursed: alreadyDisbursed,
        totalCount: alreadyDisbursedCount
    }));

    setNewFlags(Math.floor(Math.random() * 5));
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const appsForApproval = useMemo(() => allApplications.filter(a => a.status === 'Pending Admin Approval' || a.status === 'Disbursing'), [allApplications]);
  const recentActivity = useMemo(() => allApplications.slice(0, 5).sort((a,b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime()), [allApplications]);

  const districtMap = useMemo(() => districts.reduce((acc, d) => ({...acc, [d.id]: d.name}), {} as Record<string, string>), []);

  const { adminStats, dailyVelocityData } = useMemo(() => {
    const pendingSignatureAmount = appsForApproval.filter(app => app.status === 'Pending Admin Approval').reduce((sum, app) => sum + (app.amount || 0), 0);
    
    const dateMap = new Map<string, { date: string, pending: number, approved: number, rejected: number }>();
    for (let i = 6; i >= 0; i--) {
        const d = subDays(new Date(), i);
        const key = format(d, 'yyyy-MM-dd');
        dateMap.set(key, { date: format(d, 'MMM d'), pending: 0, approved: 0, rejected: 0 });
    }

    allApplications.forEach(app => {
        const key = format(new Date(app.applicationDate), 'yyyy-MM-dd');
        if (dateMap.has(key)) {
            const dayData = dateMap.get(key)!;
            const status = app.status.toLowerCase();
            if (status.includes('pending')) dayData.pending++;
            else if (status.includes('disbursed') || status.includes('approved')) dayData.approved++;
            else if (status.includes('rejected')) dayData.rejected++;
        }
    });

    return {
        adminStats: {
            totalDisbursed: `₹ ${financeTotals.totalDisbursed.toLocaleString('en-IN')}`,
            stateGovtContribution: `₹ ${(financeTotals.totalDisbursed * 0.25).toLocaleString('en-IN')}`,
            pendingSignature: `₹ ${pendingSignatureAmount.toLocaleString('en-IN')}`,
            coordinatorsActive: String(coordinators.length),
            highRiskFlags: String(allApplications.filter(app => app.fraudRiskScore > 75).length),
        },
        dailyVelocityData: Array.from(dateMap.values()),
    };
  }, [allApplications, coordinators, appsForApproval, financeTotals]);
  
  const stats = [
    { name: 'Total Disbursed (National)', value: adminStats.totalDisbursed, icon: Landmark },
    { name: 'State Govt. Contribution', value: adminStats.stateGovtContribution, icon: Banknote },
    { name: 'Pending Signature', value: adminStats.pendingSignature, icon: Clock },
    { name: 'High-Risk Flags (Total)', value: adminStats.highRiskFlags, icon: Shield },
  ];

  const handleRiskAction = (appToProcess: Application, newStatus: 'Approved' | 'Rejected') => {
      const { id, amount = 0 } = appToProcess;

      if (newStatus === 'Rejected') {
          setAllApplications(prev => prev.map(app => 
              app.id === id ? { ...app, status: 'Rejected', applicationDate: new Date().toISOString() } : app
          ));
          toast({
              title: `Application Rejected`,
              description: `The application has been moved to the rejected list.`
          });
      } else {
          setAllApplications(prev => prev.map(app => 
              app.id === id ? { ...app, status: 'Disbursing' } : app
          ));
          toast({
              title: `Disbursal Initiated`,
              description: `Payment for application ${id} is being processed.`
          });

          setTimeout(() => {
              setAllApplications(prev => prev.map(app => 
                  app.id === id ? { ...app, status: 'Disbursed', applicationDate: new Date().toISOString() } : app
              ));
              setFinanceTotals(prev => ({
                  ...prev,
                  totalDisbursed: prev.totalDisbursed + amount,
                  totalCount: prev.totalCount + 1
              }));
              toast({
                  title: `Payment Successful`,
                  description: `₹${amount.toLocaleString('en-IN')} has been successfully disbursed.`
              });
          }, 2000); 
      }
      setSelectedApp(null);
  };
  
  const remainingBalance = financeTotals.totalAllocated - financeTotals.totalDisbursed;
  const disbursedPercentage = (financeTotals.totalDisbursed / financeTotals.totalAllocated) * 100;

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
                 {stat.name.includes('Total Disbursed') && !isLoading && (
                  <p className="text-xs text-muted-foreground">
                    {financeTotals.totalCount} beneficiaries paid
                  </p>
                )}
                 {stat.name === 'High-Risk Flags (Total)' && !isLoading && (
                  <p className="text-xs text-muted-foreground">
                    +{newFlags} in last 24 hours
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart2 /> Daily Application Velocity</CardTitle>
                <CardDescription>Application status updates for the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <Skeleton className="h-[300px] w-full" />
                ) : (
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <ResponsiveContainer>
                            <BarChart data={dailyVelocityData}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} />
                                <YAxis />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Legend />
                                <Bar dataKey="pending" stackId="a" fill="var(--color-pending)" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="rejected" stackId="a" fill="var(--color-rejected)" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="approved" stackId="a" fill="var(--color-approved)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><IndianRupee /> System-Wide Financials</CardTitle>
                <CardDescription>Real-time overview of the national fund allocation and distribution.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {isLoading ? <Skeleton className="h-48 w-full"/> : <>
                    <div className="space-y-2">
                        <div className="flex justify-between items-baseline">
                            <span className="text-sm text-muted-foreground">Total Allocated (National)</span>
                            <span className="text-xl font-bold">₹ {financeTotals.totalAllocated.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-sm text-muted-foreground">Total Distributed</span>
                            <span className="text-xl font-bold text-primary">₹ {financeTotals.totalDisbursed.toLocaleString('en-IN')}</span>
                        </div>
                        <Separator/>
                        <div className="flex justify-between items-baseline">
                            <span className="text-sm text-muted-foreground">Remaining Balance</span>
                            <span className="text-xl font-bold text-green-600">₹ {remainingBalance.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Progress value={disbursedPercentage} />
                        <p className="text-center text-sm text-muted-foreground">{disbursedPercentage.toFixed(2)}% of funds distributed.</p>
                     </div>
                </>}
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="grid gap-2">
                <CardTitle>Coordinator Management</CardTitle>
                <CardDescription>
                Manage district coordinator access and performance.
                </CardDescription>
            </div>
            <Dialog open={isUserCreationDialogOpen} onOpenChange={setIsUserCreationDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="w-full sm:w-auto ml-auto gap-1">
                  <PlusCircle className="h-4 w-4" />
                  Add Coordinator
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Coordinator</DialogTitle>
                  <DialogDescription>
                    Fill out the form below to create a new coordinator account.
                  </DialogDescription>
                </DialogHeader>
                <UserCreationForm
                  allowedRoles={['coordinator']}
                  onUserCreated={() => setIsUserCreationDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>District</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                        <TableCell><Skeleton className="h-6 w-16" /></TableCell>
                        <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                      </TableRow>
                    ))
                  ) : coordinators && coordinators.length > 0 ? (
                    coordinators.map((c) => (
                        <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.name}</TableCell>
                        <TableCell>{districtMap[c.districtId]}</TableCell>
                        <TableCell>
                            <Badge variant='default' className='bg-green-600'>
                            Active
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                            </Button>
                        </TableCell>
                        </TableRow>
                    ))
                  ) : (
                    <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">No coordinators found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileClock /> Recent Activity
                </CardTitle>
                <CardDescription>
                    A real-time feed of key platform events.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                ) : recentActivity && recentActivity.length > 0 ? (
                    recentActivity.map(activity => (
                        <div key={activity.id} className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary mt-1">
                                {activity.status === 'Disbursed' ? <Banknote className="h-5 w-5" /> :
                                 activity.status === 'Approved' ? <CheckCircle2 className="h-5 w-5" /> : 
                                 <Clock className="h-5 w-5" />}
                            </div>
                            <div>
                                <p className="font-medium text-sm">
                                   {activity.status === 'Disbursed' ? 'Funds Disbursed' :
                                    activity.status === 'Approved' ? 'Application Approved' : 
                                    activity.status === 'Pending Admin Approval' ? 'Pending Approval' : 'Application Submitted'}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {activity.beneficiaryDetails.name} • {formatDistanceToNow(new Date(activity.applicationDate), { addSuffix: true })}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">No recent activity.</p>
                )}
            </CardContent>
        </Card>

      </div>
      
      <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShieldAlert /> Final Approval Queue
                </CardTitle>
                <CardDescription>
                Applications verified by coordinators and ready for your final approval.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : appsForApproval && appsForApproval.length > 0 ? (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Applicant</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>AI Risk</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {appsForApproval.map(app => {
                                  const isDisbursing = app.status === 'Disbursing';
                                  return (
                                    <TableRow key={app.id} className={cn(isDisbursing && 'opacity-50 pointer-events-none')}>
                                        <TableCell>
                                            <div className="font-medium">{app.beneficiaryDetails.name}</div>
                                            <div className="text-xs text-muted-foreground">{schemesMap[app.schemeId as string] || 'Unknown Scheme'}</div>
                                        </TableCell>
                                        <TableCell>
                                           ₹ {app.amount.toLocaleString('en-IN')}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={app.fraudRiskScore > 75 ? "destructive" : app.fraudRiskScore > 40 ? "secondary" : "outline"}>
                                                {app.fraudRiskScore}%
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="outline" size="sm" onClick={() => setSelectedApp(app)} disabled={isDisbursing}>
                                                    <Eye className="h-4 w-4 mr-1" /> View
                                                </Button>
                                                <Button variant="outline" size="sm" onClick={() => handleRiskAction(app, 'Rejected')} disabled={isDisbursing}>
                                                    <X className="h-4 w-4 mr-1" /> Reject
                                                </Button>
                                                <Button variant="default" size="sm" onClick={() => handleRiskAction(app, 'Approved')} disabled={isDisbursing}>
                                                    {isDisbursing ? (
                                                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                                    ) : (
                                                        <Check className="h-4 w-4 mr-1" />
                                                    )}
                                                    {isDisbursing ? 'Disbursing...' : 'Approve & Pay'}
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                  );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="flex h-full items-center justify-center min-h-[200px]">
                        <div className="text-center">
                            <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
                            <p className="mt-4 font-medium">All Clear!</p>
                            <p className="text-muted-foreground">
                            No applications are pending your final approval.
                            </p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
        
        <Dialog open={!!selectedApp} onOpenChange={(open) => !open && setSelectedApp(null)}>
        <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
                <DialogTitle>Application Details</DialogTitle>
                <DialogDescription>
                    Reviewing application <span className="font-mono text-foreground">{selectedApp?.id}</span> for <span className="font-semibold text-foreground">{selectedApp?.beneficiaryDetails.name}</span>
                </DialogDescription>
            </DialogHeader>
            {selectedApp && (
                <div className="grid gap-6 mt-4 max-h-[70vh] overflow-y-auto pr-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Application Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <dl>
                                <DetailItem label="Application Date" value={format(new Date(selectedApp.applicationDate), 'PPP p')} />
                                <Separator />
                                <DetailItem label="Current Status" value={selectedApp.status} />
                                <Separator />
                                <DetailItem label="AI Fraud Risk" value={`${selectedApp.fraudRiskScore}%`} />
                             </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl>
                                <DetailItem label="Full Name" value={selectedApp.beneficiaryDetails.name} />
                                <Separator />
                                <DetailItem label="Aadhaar Number" value={selectedApp.beneficiaryDetails.aadhaarNumber} />
                                <Separator />
                                <DetailItem label="Date of Birth" value={format(new Date(selectedApp.beneficiaryDetails.dateOfBirth), 'PPP')} />
                                <Separator />
                                <DetailItem label="Address" value={selectedApp.beneficiaryDetails.address} className="items-start"/>
                            </dl>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Scheme &amp; Financials</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <dl>
                                <DetailItem label="Scheme" value={schemesMap[selectedApp.schemeId]} />
                                <Separator />
                                <DetailItem label="Bank Account" value={selectedApp.bankDetails?.accountNumber} />
                                <Separator />
                                <DetailItem label="IFSC Code" value={selectedApp.bankDetails?.ifscCode} />
                                <Separator />
                                <DetailItem label="Disbursal Amount" value={`₹ ${selectedApp.amount.toLocaleString('en-IN')}`} />
                           </dl>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Documents &amp; Submissions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <DocumentItem label="Caste Certificate" value={selectedApp.documents?.casteCertificate} />
                            <Separator />
                            <DocumentItem label="FIR Copy" value={selectedApp.documents?.firCopy} />
                            <Separator />
                            <DocumentItem label="Marriage Certificate" value={selectedApp.documents?.marriageCertificate} />
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-2 sticky bottom-0 bg-background/80 backdrop-blur-sm py-4 pr-1">
                        <Button variant="outline" size="sm" onClick={() => handleRiskAction(selectedApp, 'Rejected')}>
                            <X className="mr-2 h-4 w-4" /> Reject
                        </Button>
                        <Button size="sm" onClick={() => handleRiskAction(selectedApp, 'Approved')}>
                            <Check className="mr-2 h-4 w-4" /> Approve &amp; Pay
                        </Button>
                    </div>

                </div>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

    
