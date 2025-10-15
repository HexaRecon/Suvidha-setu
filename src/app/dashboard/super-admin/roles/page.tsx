
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Loader2, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useTransition, useEffect } from "react";
import { updateUserRole } from "@/app/actions/update-user-role";
import { useToast } from "@/hooks/use-toast";

const ALL_ROLES = ['super-admin', 'admin', 'auditor', 'coordinator', 'beneficiary'];

const fakeUsers = [
    { id: '1', name: 'Super Admin User', email: 'superadmin@suvidhasetu.in', role: 'super-admin' },
    { id: 'sa-2', name: 'Second Super Admin', email: 'superadmin2@suvidhasetu.in', role: 'super-admin' },
    { id: '2', name: 'Admin User', email: 'admin@suvidhasetu.in', role: 'admin' },
    { id: 'admin-2', name: 'Finance Admin', email: 'finance.admin@suvidhasetu.in', role: 'admin' },
    { id: '3', name: 'Auditor User', email: 'auditor@suvidhasetu.in', role: 'auditor' },
    { id: 'auditor-2', name: 'External Auditor', email: 'ext.auditor@suvidhasetu.in', role: 'auditor' },
    { id: '4', name: 'Coordinator Chennai', email: 'coord.chennai@suvidhasetu.in', role: 'coordinator' },
    { id: 'coord-2', name: 'Coordinator Madurai', email: 'coord.madurai@suvidhasetu.in', role: 'coordinator' },
    { id: '5', name: 'Ramesh Kumar', email: 'beneficiary1@suvidhasetu.in', role: 'beneficiary' },
    { id: '6', name: 'Sunita Sharma', email: 'beneficiary2@suvidhasetu.in', role: 'beneficiary' },
    { id: '7', name: 'Amit Singh', email: 'beneficiary3@suvidhasetu.in', role: 'beneficiary' },
    { id: '8', name: 'Priya Verma', email: 'beneficiary4@suvidhasetu.in', role: 'beneficiary' },
];

function RoleSelector({ userId, currentRole }: { userId: string, currentRole: string }) {
    const [role, setRole] = useState(currentRole);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleRoleChange = (newRole: string) => {
        if (newRole === role) return;

        startTransition(async () => {
            try {
                // In a real app, this server action would update Firestore.
                // For this prototype, we just optimistically update the UI state.
                // await updateUserRole({ userId, newRole });
                console.log(`Simulating role update for ${userId} to ${newRole}`);
                setRole(newRole);
                toast({
                    title: "Role Updated",
                    description: `User role has been changed to ${newRole}.`,
                });
            } catch (error: any) {
                console.error("Failed to update role:", error);
                toast({
                    variant: "destructive",
                    title: "Update Failed",
                    description: error.message || "Could not update the user's role.",
                });
            }
        });
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="capitalize w-36 justify-between">
                    {isPending ? <Loader2 className="animate-spin h-4 w-4" /> : role}
                    <UserCog className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuRadioGroup value={role} onValueChange={handleRoleChange}>
                    {ALL_ROLES.map((r) => (
                        <DropdownMenuRadioItem key={r} value={r} className="capitalize">
                            {r}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}


export default function RolesPage() {
    const [users, setUsers] = useState(fakeUsers);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="space-y-8">
             <div>
                <Button variant="outline" asChild>
                <Link href="/dashboard/super-admin">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Super Admin Dashboard
                </Link>
                </Button>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Role & Permission Management</CardTitle>
                    <CardDescription>
                        Assign roles to users to grant them specific permissions across the platform.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead className="text-right pr-12">Role</TableHead>
                                </TableRow>
                            </TableHeader>
                             <TableBody>
                                {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                                    <TableCell className="text-right pr-12"><Skeleton className="h-8 w-36 ml-auto" /></TableCell>
                                    </TableRow>
                                ))
                                ) : users && users.length > 0 ? (
                                users.map((user) => (
                                    <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.name || 'N/A'}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell className="text-right">
                                        <RoleSelector userId={user.id} currentRole={user.role} />
                                    </TableCell>
                                    </TableRow>
                                ))
                                ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="h-24 text-center">No users found.</TableCell>
                                </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
