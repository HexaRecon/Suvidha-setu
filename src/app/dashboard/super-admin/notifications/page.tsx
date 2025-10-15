
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Bell, FileEdit, Send, Mail, MessageSquare, PlusCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const templates = [
    { id: 'app-approved', name: 'Application Approved', channels: ['SMS', 'Email', 'In-App'], lastUpdated: '2024-07-20' },
    { id: 'app-rejected', name: 'Application Rejected', channels: ['SMS', 'Email', 'In-App'], lastUpdated: '2024-07-20' },
    { id: 'fund-disbursed', name: 'Fund Disbursed', channels: ['SMS', 'WhatsApp'], lastUpdated: '2024-06-15' },
    { id: 'grievance-received', name: 'Grievance Acknowledged', channels: ['SMS'], lastUpdated: '2024-05-10' },
]

export default function NotificationsPage() {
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
                        <CardTitle>Broadcast Notification</CardTitle>
                        <CardDescription>
                            Send a one-time message to all platform users. Use with caution.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea placeholder="Type your broadcast message here..." rows={6} />
                        <Button className="w-full">
                            <Send className="mr-2 h-4 w-4" />
                            Send Broadcast
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="grid gap-2">
                            <CardTitle>Notification Templates</CardTitle>
                            <CardDescription>
                                Manage automated messages for different system events.
                            </CardDescription>
                        </div>
                         <Button size="sm" className="ml-auto gap-1">
                            <PlusCircle className="h-4 w-4" />
                            New Template
                        </Button>
                    </CardHeader>
                    <CardContent>
                       <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Template</TableHead>
                                        <TableHead>Channels</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {templates.map((template) => (
                                        <TableRow key={template.id}>
                                            <TableCell className="font-medium">{template.name}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                {template.channels.map(c => (
                                                    <Badge key={c} variant="secondary">{c}</Badge>
                                                ))}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon">
                                                    <FileEdit className="h-4 w-4" />
                                                </Button>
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
