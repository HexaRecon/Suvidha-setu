
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, DatabaseZap, Download, Upload, History, FileWarning, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const initialBackupHistory = [
    { id: 'backup-20240729-01', timestamp: '2024-07-29 02:00:00', type: 'Automatic', size: '2.1 GB', status: 'Completed' },
    { id: 'backup-20240728-01', timestamp: '2024-07-28 02:00:00', type: 'Automatic', size: '2.0 GB', status: 'Completed' },
    { id: 'backup-20240727-manual', timestamp: '2024-07-27 15:30:00', type: 'Manual', size: '1.9 GB', status: 'Completed' },
    { id: 'backup-20240727-01', timestamp: '2024-07-27 02:00:00', type: 'Automatic', size: '1.9 GB', status: 'Failed' },
];

type Backup = typeof initialBackupHistory[0];

export default function DataManagementPage() {
    const [backups, setBackups] = useState<Backup[]>(initialBackupHistory);
    const [isBackingUp, setIsBackingUp] = useState(false);
    const { toast } = useToast();

    const handleCreateBackup = () => {
        setIsBackingUp(true);
        toast({
            title: "Backup In Progress",
            description: "Creating a manual database backup. This may take a few moments.",
        });

        // Simulate a network request
        setTimeout(() => {
            const newBackup: Backup = {
                id: `backup-${Date.now()}`,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
                type: 'Manual',
                size: `${(Math.random() * (2.5 - 2.0) + 2.0).toFixed(1)} GB`,
                status: 'Completed'
            };

            setBackups(prev => [newBackup, ...prev]);
            setIsBackingUp(false);
            toast({
                title: "Backup Complete",
                description: "Manual backup has been created successfully.",
            });
        }, 2000);
    }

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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <DatabaseZap /> Backup & Restore
                        </CardTitle>
                        <CardDescription>
                            Manage database backups and restore points.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <Alert variant="destructive">
                            <FileWarning className="h-4 w-4" />
                            <AlertTitle>Important</AlertTitle>
                            <AlertDescription>
                                Restoring data will overwrite current information and may cause downtime. Proceed with caution.
                            </AlertDescription>
                        </Alert>
                        <Button className="w-full" onClick={handleCreateBackup} disabled={isBackingUp}>
                            {isBackingUp ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Download className="mr-2 h-4 w-4" />
                            )}
                            {isBackingUp ? 'Backup in Progress...' : 'Create Manual Backup Now'}
                        </Button>
                        <Button variant="outline" className="w-full">
                             <Upload className="mr-2 h-4 w-4" />
                            Restore from Backup
                        </Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <History /> Backup History
                        </CardTitle>
                        <CardDescription>
                            Log of recent automatic and manual backups.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Timestamp</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {backups.map((backup) => (
                                        <TableRow key={backup.id}>
                                            <TableCell className="font-mono text-xs whitespace-nowrap">{backup.timestamp}</TableCell>
                                            <TableCell>
                                                <Badge variant={backup.type === 'Manual' ? 'default' : 'outline'}>{backup.type}</Badge>
                                            </TableCell>
                                             <TableCell>
                                                <Badge variant={backup.status === 'Completed' ? 'default' : 'destructive'} className={backup.status === 'Completed' ? 'bg-green-600' : ''}>
                                                    {backup.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm">Download</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}
