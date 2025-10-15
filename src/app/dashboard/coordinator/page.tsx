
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { MoreHorizontal, Check, X, Clock, CheckCircle2, File, XCircle, FileText, Download, ShieldAlert, Eye, SettingsIcon, CheckCircle, FileClock, ArrowLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import React, { useMemo, useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { schemesMap } from '@/lib/data';
import { format, formatDistanceToNow } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const fakeApplications = [
    {
        id: 'app-coord-1',
        beneficiaryDetails: { name: 'Ramesh Kumar', districtId: 'chennai', aadhaarNumber: '123456789012', dateOfBirth: '1985-05-20T00:00:00Z', address: '123, Main Street, Anna Nagar, Chennai - 600040', digiLockerId: 'RAMESH123' },
        schemeId: 'scheme-poa-rules',
        bankDetails: { accountNumber: '112233445566', ifscCode: 'HDFC0001234' },
        status: 'Pending',
        fraudRiskScore: 88,
        applicationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
        documents: { firCopy: 'fir_ramesh.pdf', casteCertificate: 'caste_ramesh.pdf' },
        incidentDetails: { firOption: 'upload', firDescription: '' }
    },
    {
        id: 'app-coord-2',
        beneficiaryDetails: { name: 'Sunita Sharma', districtId: 'chennai', aadhaarNumber: '987654321098', dateOfBirth: '1992-11-15T00:00:00Z', address: '45, Beach Road, Besant Nagar, Chennai - 600090', digiLockerId: '' },
        schemeId: 'scheme-inter-caste',
        bankDetails: { accountNumber: '998877665544', ifscCode: 'ICIC0005678' },
        status: 'Pending',
        fraudRiskScore: 32,
        applicationDate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
        documents: { marriageCertificate: 'marriage_sunita.pdf', casteCertificate: 'caste_sunita.pdf' },
        incidentDetails: { firOption: 'upload', firDescription: '' }
    },
    { id: 'app-coord-3', beneficiaryDetails: { name: 'Amit Singh', districtId: 'chennai', aadhaarNumber: '555666777888', dateOfBirth: '1990-01-01T00:00:00Z', address: 'XYZ Colony, Chennai' }, schemeId: 'scheme-pcr-central-assistance', status: 'Approved', fraudRiskScore: 12, applicationDate: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(), documents: {}, bankDetails: { accountNumber: '555666777888', ifscCode: 'SBIN0001111' }, incidentDetails: { firOption: 'describe', firDescription: 'Incident occurred on date...' } },
    { id: 'app-coord-4', beneficiaryDetails: { name: 'Priya Verma', districtId: 'chennai', aadhaarNumber: '111222333444', dateOfBirth: '1988-02-02T00:00:00Z', address: 'ABC Street, Chennai' }, schemeId: 'scheme-victim-compensation-general', status: 'Rejected', fraudRiskScore: 55, applicationDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(), documents: {}, bankDetails: { accountNumber: '111222333444', ifscCode: 'AXIS0002222' }, incidentDetails: { firOption: 'upload', firDescription: '' } },
    { id: 'app-coord-5', beneficiaryDetails: { name: 'Mohan Lal', districtId: 'chennai', aadhaarNumber: '888777666555', dateOfBirth: '1975-03-03T00:00:00Z', address: 'LMN Nagar, Chennai' }, schemeId: 'scheme-poa-rules', status: 'Pending Admin Approval', fraudRiskScore: 25, applicationDate: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(), documents: {}, bankDetails: { accountNumber: '888777666555', ifscCode: 'PUNB0003333' }, incidentDetails: { firOption: 'upload', firDescription: '' } },
    {
        id: 'app-coord-6',
        beneficiaryDetails: { name: 'Kavita Iyer', districtId: 'chennai', aadhaarNumber: '234567890123', dateOfBirth: '1995-08-10T00:00:00Z', address: '789 Park Avenue, Nungambakkam, Chennai - 600034', digiLockerId: 'KAVITA95' },
        schemeId: 'scheme-victim-compensation-general',
        bankDetails: { accountNumber: '223344556677', ifscCode: 'KKBK0008456' },
        status: 'Pending',
        fraudRiskScore: 95,
        applicationDate: new Date().toISOString(),
        documents: { firCopy: 'fir_kavita.pdf' },
        incidentDetails: { firOption: 'upload', firDescription: '' }
    },
    {
        id: 'app-coord-7',
        beneficiaryDetails: { name: 'Arjun Reddy', districtId: 'chennai', aadhaarNumber: '345678901234', dateOfBirth: '1980-03-25T00:00:00Z', address: 'Plot 5, Greenways Lane, Adyar, Chennai - 600020', digiLockerId: '' },
        schemeId: 'scheme-poa-rules',
        bankDetails: { accountNumber: '334455667788', ifscCode: 'IDIB000A050' },
        status: 'Pending',
        fraudRiskScore: 65,
        applicationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
        documents: { firCopy: 'fir_arjun.pdf', casteCertificate: 'caste_arjun.pdf' },
        incidentDetails: { firOption: 'upload', firDescription: '' }
    },
    {
        id: 'app-coord-8',
        beneficiaryDetails: { name: 'Meena Kumari', districtId: 'chennai', aadhaarNumber: '456789012345', dateOfBirth: '1998-12-01T00:00:00Z', address: 'H-block, Valmiki Nagar, Thiruvanmiyur, Chennai - 600041', digiLockerId: 'MEENA98' },
        schemeId: 'scheme-inter-caste',
        bankDetails: { accountNumber: '445566778899', ifscCode: 'CIUB0000145' },
        status: 'Approved',
        fraudRiskScore: 5,
        applicationDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
        documents: { marriageCertificate: 'marriage_meena.pdf', casteCertificate: 'caste_meena.pdf' },
        incidentDetails: { firOption: 'upload', firDescription: '' }
    }
];


type Application = typeof fakeApplications[0];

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

export default function CoordinatorDashboard() {
  const { toast } = useToast();
  const [allApplications, setAllApplications] = useState(fakeApplications);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const { applicationsForTable, coordinatorStats, highRiskQueue, recentActivity } = useMemo(() => {
    const pendingApplications = allApplications.filter(app => app.status === 'Pending');
    const totalApplications = allApplications.length;
    const pendingVerification = pendingApplications.length;
    const approved = allApplications.filter(app => app.status === 'Approved' || app.status === 'Pending Admin Approval').length;
    const rejected = allApplications.filter(app => app.status === 'Rejected').length;
    const highRisk = pendingApplications.filter(app => app.fraudRiskScore > 75).sort((a,b) => b.fraudRiskScore - a.fraudRiskScore);
    const activity = allApplications.sort((a,b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime()).slice(0,5);

    return {
        applicationsForTable: pendingApplications,
        coordinatorStats: {
            totalApplications: String(totalApplications),
            pendingVerification: String(pendingVerification),
            approved: String(approved),
            rejected: String(rejected),
        },
        highRiskQueue: highRisk.slice(0, 3), // Show top 3 high-risk apps
        recentActivity: activity,
    };
  }, [allApplications]);
  
  const stats = [
    { name: 'Total Applications', value: coordinatorStats.totalApplications, icon: File },
    { name: 'Pending Verification', value: coordinatorStats.pendingVerification, icon: Clock },
    { name: 'Approved', value: coordinatorStats.approved, icon: CheckCircle2 },
    { name: 'Rejected', value: coordinatorStats.rejected, icon: XCircle },
  ];

  const handleApplicationAction = (appId: string, newStatus: 'Pending Admin Approval' | 'Rejected', applicantName: string) => {
    toast({
        title: `Application ${newStatus === 'Rejected' ? 'Rejected' : 'Approved'}`,
        description: `The application for ${applicantName} has been processed.`
    });
    setAllApplications(prev => prev.map(app => app.id === appId ? { ...app, status: newStatus, applicationDate: new Date().toISOString() } : app));
    setSelectedApp(null); // Close the dialog after action
  };
  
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pending Applications</CardTitle>
            <CardDescription>
              Review and process new applications for your district.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Scheme</TableHead>
                    <TableHead>AI Risk</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                      Array.from({length: 4}).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                          <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                          <TableCell><Skeleton className="h-6 w-16" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-8 w-8" /></TableCell>
                        </TableRow>
                      ))
                    ) : applicationsForTable && applicationsForTable.length > 0 ? (
                        applicationsForTable.map((app) => (
                        <TableRow key={app.id}>
                            <TableCell className="font-medium whitespace-nowrap">{app.beneficiaryDetails.name}</TableCell>
                            <TableCell className="whitespace-nowrap">{schemesMap[app.schemeId]}</TableCell>
                            <TableCell>
                               <Badge variant={app.fraudRiskScore > 75 ? "destructive" : app.fraudRiskScore > 40 ? "secondary" : "outline"}>
                                    {app.fraudRiskScore}%
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setSelectedApp(app)}>View Details</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleApplicationAction(app.id, 'Pending Admin Approval', app.beneficiaryDetails.name)}>
                                    <Check className="mr-2 h-4 w-4" /> Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive" onClick={() => handleApplicationAction(app.id, 'Rejected', app.beneficiaryDetails.name)}>
                                    <X className="mr-2 h-4 w-4" /> Reject
                                </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            </TableCell>
                        </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">No pending applications for your district.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
                </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShieldAlert className="text-destructive" /> High-Risk Priority Queue
                    </CardTitle>
                    <CardDescription>
                        AI-flagged applications needing immediate attention.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-14 w-full" />
                            <Skeleton className="h-14 w-full" />
                        </div>
                    ) : highRiskQueue.length > 0 ? (
                        <div className="space-y-3">
                            {highRiskQueue.map(app => (
                                <div key={app.id} className="rounded-lg border bg-card p-3">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="font-semibold">{app.beneficiaryDetails.name}</p>
                                            <p className="text-xs text-muted-foreground">{schemesMap[app.schemeId]}</p>
                                        </div>
                                        <Badge variant="destructive">{app.fraudRiskScore}%</Badge>
                                    </div>
                                    <div className="mt-3 flex gap-2">
                                        <Button size="sm" variant="outline" className="w-full" onClick={() => setSelectedApp(app)}>
                                            <Eye className="mr-2 h-4 w-4" /> View
                                        </Button>
                                        <Button size="sm" className="w-full" onClick={() => handleApplicationAction(app.id, 'Pending Admin Approval', app.beneficiaryDetails.name)}>
                                            <Check className="mr-2 h-4 w-4" /> Approve
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex h-full min-h-[150px] flex-col items-center justify-center text-center">
                            <CheckCircle className="h-12 w-12 text-green-500" />
                            <p className="mt-4 font-medium">All Clear!</p>
                            <p className="text-sm text-muted-foreground">No high-risk applications in the queue.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileClock /> Recent Activity
                    </CardTitle>
                    <CardDescription>
                        A feed of the latest events in your district.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ) : recentActivity.length > 0 ? (
                        recentActivity.map(activity => (
                            <div key={activity.id} className="flex items-start gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary mt-1">
                                    {activity.status === 'Approved' ? <CheckCircle2 className="h-5 w-5" /> : 
                                     activity.status === 'Rejected' ? <XCircle className="h-5 w-5" /> : 
                                     <Clock className="h-5 w-5" />}
                                </div>
                                <div>
                                    <p className="font-medium text-sm">
                                    {activity.status === 'Approved' ? 'Application Approved' : 
                                    activity.status === 'Pending Admin Approval' ? 'Sent for Admin Approval' :
                                    activity.status === 'Rejected' ? 'Application Rejected' :
                                    'New Application'}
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
      </div>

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
                                <DetailItem label="DigiLocker ID" value={selectedApp.beneficiaryDetails.digiLockerId} />
                                <Separator />
                                <DetailItem label="Date of Birth" value={format(new Date(selectedApp.beneficiaryDetails.dateOfBirth), 'PPP')} />
                                <Separator />
                                <DetailItem label="Address" value={selectedApp.beneficiaryDetails.address} className="items-start"/>
                            </dl>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Scheme & Financials</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <dl>
                                <DetailItem label="Scheme" value={schemesMap[selectedApp.schemeId]} />
                                <Separator />
                                <DetailItem label="Bank Account" value={selectedApp.bankDetails?.accountNumber} />
                                <Separator />
                                <DetailItem label="IFSC Code" value={selectedApp.bankDetails?.ifscCode} />
                           </dl>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Documents & Submissions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <DocumentItem label="Caste Certificate" value={selectedApp.documents?.casteCertificate} />
                            <Separator />
                             {selectedApp.incidentDetails.firOption === 'upload' ? (
                                <DocumentItem label="FIR Copy" value={selectedApp.documents?.firCopy} />
                            ) : (
                                <DetailItem label="FIR Description" value={selectedApp.incidentDetails.firDescription} className="items-start"/>
                            )}
                            <Separator />
                            <DocumentItem label="Marriage Certificate" value={selectedApp.documents?.marriageCertificate} />
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-2 sticky bottom-0 bg-background/80 backdrop-blur-sm py-4 pr-1">
                        <Button variant="outline" size="sm" onClick={() => handleApplicationAction(selectedApp.id, 'Rejected', selectedApp.beneficiaryDetails.name)}>
                            <X className="mr-2 h-4 w-4" /> Reject
                        </Button>
                        <Button size="sm" onClick={() => handleApplicationAction(selectedApp.id, 'Pending Admin Approval', selectedApp.beneficiaryDetails.name)}>
                            <Check className="mr-2 h-4 w-4" /> Approve
                        </Button>
                    </div>

                </div>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

    
