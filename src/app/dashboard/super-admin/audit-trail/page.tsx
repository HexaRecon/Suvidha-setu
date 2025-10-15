
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, FileClock, Search, Download, Calendar as CalendarIcon, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { useState } from "react";

const initialAuditLogs = [
    { id: 1, timestamp: "2024-07-29 14:30:15", user: "superadmin@suvidhasetu.in", action: "UPDATE_ROLE", entity: "users/admin@suvidhasetu.in", details: "Changed role from 'admin' to 'super-admin'" },
    { id: 2, timestamp: "2024-07-29 11:05:45", user: "admin@suvidhasetu.in", action: "APPROVE_APP", entity: "applications/APP-0812", details: "Application for Sunita Devi approved" },
    { id: 3, timestamp: "2024-07-28 18:22:01", user: "system", action: "FLAG_RISK", entity: "applications/APP-0817", details: "AI detected high risk (92%) for application by Aarav Sharma" },
    { id: 4, timestamp: "2024-07-28 15:10:00", user: "coordinator@suvidhasetu.in", action: "REJECT_APP", entity: "applications/APP-0755", details: "Rejected due to mismatched documents" },
    { id: 5, timestamp: "2024-07-27 09:00:32", user: "auditor@suvidhasetu.in", action: "EXPORT_REPORT", entity: "reports/audit_2024_q2", details: "Exported Q2 financial audit report" },
];

export default function AuditTrailPage() {
    const [date, setDate] = useState<Date | undefined>(undefined);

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
                    <CardTitle className="flex items-center gap-2">
                        <FileClock /> Audit Trail
                    </CardTitle>
                    <CardDescription>
                        An immutable log of all significant actions performed on the platform.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <div className="relative flex-grow">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by user, action, or entity..." className="pl-8 w-full" />
                        </div>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className="w-full sm:w-auto justify-start text-left font-normal"
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>

                        <Select>
                            <SelectTrigger className="w-full sm:w-[180px] shrink-0">
                                <SelectValue placeholder="Filter by action..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Actions</SelectItem>
                                <SelectItem value="UPDATE_ROLE">Update Role</SelectItem>
                                <SelectItem value="APPROVE_APP">Approve Application</SelectItem>
                                <SelectItem value="REJECT_APP">Reject Application</SelectItem>
                                <SelectItem value="FLAG_RISK">Flag Risk</SelectItem>
                                <SelectItem value="EXPORT_REPORT">Export Report</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline" className="w-full sm:w-auto shrink-0">
                            <Download className="mr-2 h-4 w-4" />
                            Export CSV
                        </Button>
                    </div>

                   <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Timestamp</TableHead>
                                    <TableHead>User</TableHead>
                                    <TableHead>Action</TableHead>
                                    <TableHead>Details</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {initialAuditLogs.map((log) => (
                                    <TableRow key={log.id}>
                                        <TableCell className="font-mono text-xs whitespace-nowrap">{log.timestamp}</TableCell>
                                        <TableCell>{log.user}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary">{log.action}</Badge>
                                        </TableCell>
                                        <TableCell>{log.details}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                   </div>
                </CardContent>
            </Card>
        </div>
    )
}
