
'use client';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  CheckCircle2,
  BarChart,
  Shield,
  SlidersHorizontal,
  Bell,
  KeyRound,
  Wrench,
  ToggleRight,
  UserCog,
  PlusCircle,
  MoreHorizontal,
  Briefcase,
  User,
  Building,
  UserCheck,
  FileClock,
  HeartPulse,
  DatabaseZap,
  ShieldQuestion,
  ArrowLeft,
} from 'lucide-react';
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
import { Button } from '@/components/ui/button';
import { useState, useMemo, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const tools = [
  { name: 'Role & Permission', href: '/dashboard/super-admin/roles', icon: UserCog },
  { name: 'Workflow Builder', href: '/dashboard/super-admin/workflows', icon: SlidersHorizontal },
  { name: 'System Notifications', href: '/dashboard/super-admin/notifications', icon: Bell },
  { name: 'API & Key Management', href: '/dashboard/super-admin/api-keys', icon: KeyRound },
  { name: 'Feature Toggles', href: '/dashboard/super-admin/features', icon: ToggleRight },
  { name: 'System Configuration', href: '/dashboard/super-admin/system-config', icon: Wrench },
  { name: 'Audit Trail', href: '/dashboard/super-admin/audit-trail', icon: FileClock },
  { name: 'System Health', href: '/dashboard/super-admin/system-health', icon: HeartPulse },
  { name: 'Data Management', href: '/dashboard/super-admin/data-management', icon: DatabaseZap },
];

const userRoles = [
    { role: 'super-admin', icon: ShieldQuestion, title: "Super Admins" },
    { role: 'admin', icon: Building, title: "Admins" },
    { role: 'auditor', icon: UserCheck, title: "Auditors" },
    { role: 'coordinator', icon: Briefcase, title: "Coordinators" },
    { role: 'beneficiary', icon: User, title: "Beneficiaries" },
]

const fakeUsers = [
    { id: '1', name: 'Super Admin User', email: 'superadmin@suvidhasetu.in', role: 'super-admin', phoneNumber: '9876543210' },
    { id: 'sa-2', name: 'Second Super Admin', email: 'superadmin2@suvidhasetu.in', role: 'super-admin', phoneNumber: '9876543200' },
    { id: '2', name: 'Admin User', email: 'admin@suvidhasetu.in', role: 'admin', phoneNumber: '9876543211' },
    { id: 'admin-2', name: 'Finance Admin', email: 'finance.admin@suvidhasetu.in', role: 'admin', phoneNumber: '9876543201' },
    { id: '3', name: 'Auditor User', email: 'auditor@suvidhasetu.in', role: 'auditor', phoneNumber: '9876543212' },
    { id: 'auditor-2', name: 'External Auditor', email: 'ext.auditor@suvidhasetu.in', role: 'auditor', phoneNumber: '9876543202' },
    { id: '4', name: 'Coordinator Chennai', email: 'coord.chennai@suvidhasetu.in', role: 'coordinator', phoneNumber: '9876543213' },
    { id: 'coord-2', name: 'Coordinator Madurai', email: 'coord.madurai@suvidhasetu.in', role: 'coordinator', phoneNumber: '9876543203' },
    { id: '5', name: 'Ramesh Kumar', email: 'beneficiary1@suvidhasetu.in', role: 'beneficiary', phoneNumber: '9876543214' },
    { id: '6', name: 'Sunita Sharma', email: 'beneficiary2@suvidhasetu.in', role: 'beneficiary', phoneNumber: '9876543215' },
    { id: '7', name: 'Amit Singh', email: 'beneficiary3@suvidhasetu.in', role: 'beneficiary', phoneNumber: '9876543216' },
    { id: '8', name: 'Priya Verma', email: 'beneficiary4@suvidhasetu.in', role: 'beneficiary', phoneNumber: '9876543217' },
];


export default function SuperAdminDashboard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [users, setUsers] = useState(fakeUsers);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  
  const userCount = users?.length || 0;

  const usersByRole = useMemo(() => {
    if (!users) return {};
    return users.reduce((acc, user) => {
        const role = user.role || 'beneficiary';
        if (!acc[role]) {
            acc[role] = [];
        }
        acc[role].push(user);
        return acc;
    }, {} as {[key: string]: any[]});
  }, [users]);

  const superAdminStats = [
    { name: 'Active Users', value: isLoading ? null : userCount.toLocaleString(), icon: Users },
    { name: 'API Status', value: 'All Green', icon: CheckCircle2, color: 'text-green-500' },
    { name: 'System Load', value: 'Optimal', icon: BarChart },
    { name: 'Security Events', value: '2', icon: Shield },
  ];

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
        {superAdminStats.map((stat) => {
          const Icon = stat.icon as LucideIcon;
          return (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <Icon className={`h-4 w-4 text-muted-foreground ${stat.color ?? ''}`} />
              </CardHeader>
              <CardContent>
                {stat.value === null ? (
                    <Skeleton className="h-8 w-1/2" />
                ) : (
                    <div className="text-2xl font-bold">{stat.value}</div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
         <Card className="lg:col-span-2">
            <Tabs defaultValue="coordinator">
                <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className='grid gap-2'>
                        <CardTitle>User Management</CardTitle>
                        <CardDescription>
                            Create and manage system user accounts by role.
                        </CardDescription>
                         <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mt-2">
                            {userRoles.map(({role, title, icon: Icon}) => (
                                <TabsTrigger key={role} value={role} className='gap-2'>
                                    <Icon className="h-4 w-4"/>
                                    {title}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button size="sm" className="w-full sm:w-auto ml-auto gap-1 flex-shrink-0">
                        <PlusCircle className="h-4 w-4" />
                        Create User
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Create New System User</DialogTitle>
                        <DialogDescription>
                            Fill out the form to create a new Admin or Auditor account.
                        </DialogDescription>
                        </DialogHeader>
                        <UserCreationForm
                        allowedRoles={['admin', 'auditor', 'coordinator']}
                        onUserCreated={() => setIsDialogOpen(false)}
                        />
                    </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    {userRoles.map(({role, title}) => (
                        <TabsContent key={role} value={role}>
                            <div className="overflow-x-auto">
                                <Table>
                                <TableHeader>
                                    <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead className='hidden sm:table-cell'>Phone</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isLoading ? (
                                    Array.from({ length: 3 }).map((_, i) => (
                                        <TableRow key={i}>
                                        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                                        <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                                        <TableCell className='hidden sm:table-cell'><Skeleton className="h-5 w-24" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                                        </TableRow>
                                    ))
                                    ) : usersByRole[role] && usersByRole[role].length > 0 ? (
                                    usersByRole[role].map((user) => (
                                        <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.name || 'N/A'}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell className='hidden sm:table-cell'>{user.phoneNumber || 'N/A'}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">View user</span>
                                            </Button>
                                        </TableCell>
                                        </TableRow>
                                    ))
                                    ) : (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center">No {title} found.</TableCell>
                                    </TableRow>
                                    )}
                                </TableBody>
                                </Table>
                            </div>
                        </TabsContent>
                    ))}
                </CardContent>
            </Tabs>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Admin Tools</CardTitle>
            <CardDescription>
              Global configuration and management utilities.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 text-sm">
            {tools.map((tool) => {
              const ToolIcon = tool.icon as LucideIcon;
              return (
                <Link href={tool.href} key={tool.name}>
                  <div
                    className="flex cursor-pointer items-center gap-4 rounded-lg border p-4 text-left transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <ToolIcon className="h-6 w-6" />
                    <span className="font-medium">{tool.name}</span>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
