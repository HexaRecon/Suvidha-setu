
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
  Globe,
  Lock,
  ArrowLeft,
  Bell,
  Download,
  ListFilter,
  Zap,
  PlusCircle,
  Trash2,
  Bot,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';


export default function CoordinatorSettingsPage() {
    const { toast } = useToast();
    
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
    const [notifications, setNotifications] = useState({
        newApplications: true,
        escalations: true,
    });
    const [defaultView, setDefaultView] = useState('newest');
    const [quickReasons, setQuickReasons] = useState([
        {id: 1, text: 'Incomplete or unclear documents.'},
        {id: 2, text: 'Information mismatch with Aadhaar.'},
        {id: 3, text: 'Scheme eligibility criteria not met.'},
    ]);

    const dashboardPath = '/dashboard/coordinator';
    
    const handleChangePassword = () => {
        toast({
            title: "Password Changed",
            description: "Your password has been updated successfully.",
        });
        setIsPasswordDialogOpen(false);
    }
    
    const handleRemoveReason = (id: number) => {
        setQuickReasons(prev => prev.filter(r => r.id !== id));
        toast({
            title: 'Reason Removed',
            description: 'The quick rejection reason has been removed.',
        });
    };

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
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Coordinator Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, preferences, and workflow toolkit.
        </p>
      </div>
      
       <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ListFilter /> Dashboard Preferences
                    </CardTitle>
                    <CardDescription>
                        Customize your default dashboard view.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="default-view">Default Application Sorting</Label>
                        <Select value={defaultView} onValueChange={setDefaultView}>
                            <SelectTrigger id="default-view">
                                <SelectValue placeholder="Select default view" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest First</SelectItem>
                                <SelectItem value="risk">Highest AI Risk First</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-sm text-muted-foreground">
                            Choose how to sort the pending applications table by default.
                        </p>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell /> Notifications
                    </CardTitle>
                    <CardDescription>
                        Choose which alerts you want to receive.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="new-apps" className="font-medium">New Application Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notify when a new application is submitted in your district.</p>
                        </div>
                        <Switch
                            id="new-apps"
                            checked={notifications.newApplications}
                            onCheckedChange={(checked) => setNotifications(prev => ({...prev, newApplications: checked}))}
                        />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="escalations" className="font-medium">Admin Escalations</Label>
                            <p className="text-sm text-muted-foreground">Notify when an application status is changed by an Admin.</p>
                        </div>
                        <Switch
                            id="escalations"
                            checked={notifications.escalations}
                            onCheckedChange={(checked) => setNotifications(prev => ({...prev, escalations: checked}))}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
        
        <Card>
            <CardHeader>
                 <CardTitle className="flex items-center gap-2">
                    <Zap /> Workflow Toolkit
                </CardTitle>
                <CardDescription>
                    Configure productivity tools to streamline your application review process.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h3 className="font-medium flex items-center gap-2"><Sparkles className="text-primary"/> Quick Rejection Reasons</h3>
                    {quickReasons.map(reason => (
                        <div key={reason.id} className="flex items-center justify-between rounded-lg border p-3">
                            <p className="text-sm text-muted-foreground">{reason.text}</p>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRemoveReason(reason.id)}>
                                <Trash2 className="h-4 w-4 text-destructive"/>
                                <span className="sr-only">Remove reason</span>
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4"/>
                        Add New Reason
                    </Button>
                </div>
                 <div className="space-y-4">
                    <h3 className="font-medium flex items-center gap-2"><MessageSquare className="text-primary"/> Message Templates</h3>
                     <div className="flex items-center justify-between rounded-lg border p-3">
                        <p className="text-sm text-muted-foreground">"Please upload a clearer copy of your Aadhaar card."</p>
                         <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Trash2 className="h-4 w-4 text-destructive"/>
                         </Button>
                    </div>
                     <Button variant="outline" className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4"/>
                        Add New Template
                    </Button>
                </div>
                <div className="space-y-4 md:col-span-2">
                    <h3 className="font-medium flex items-center gap-2"><Bot className="text-primary"/> AI Assist Configuration</h3>
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="auto-flag" className="font-medium">Auto-flag high-risk applications</Label>
                            <p className="text-sm text-muted-foreground">Automatically move applications with AI risk score above 80% to top of queue.</p>
                        </div>
                        <Switch id="auto-flag" />
                    </div>
                </div>
            </CardContent>
        </Card>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Lock /> Security
                </CardTitle>
                <CardDescription>
                Manage your account security settings.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Dialog open={isPasswordDialogOpen} onOpenChange={setIsPasswordDialogOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                            Change Password
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Change Password</DialogTitle>
                            <DialogDescription>
                                Enter your current and new password below.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input id="current-password" type="password" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input id="new-password" type="password" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <Input id="confirm-password" type="password" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleChangePassword}>Save Password</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Download /> Data Export
                </CardTitle>
                <CardDescription>
                Download reports of your applications.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                    <Download className="mr-2 h-4 w-4" />
                    Download Approved Applications
                </Button>
                <Button variant="outline" className="w-full justify-start">
                    <Download className="mr-2 h-4 w-4" />
                    Download Rejected Applications
                </Button>
            </CardContent>
        </Card>
       </div>

    </div>
  );
}
