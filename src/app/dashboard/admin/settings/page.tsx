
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
  Lock,
  ArrowLeft,
  Bell,
  Download,
  Globe,
  ShieldCheck,
  Banknote,
  Timer,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


export default function AdminSettingsPage() {
    const { toast } = useToast();
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
    const [notifications, setNotifications] = useState({
        approvalQueue: true,
        highRisk: true,
    });
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [sessionTimeout, setSessionTimeout] = useState('30');
    const dashboardPath = '/dashboard/admin';
    
    const handleChangePassword = () => {
        toast({
            title: "Password Changed",
            description: "Your password has been updated successfully.",
        });
        setIsPasswordDialogOpen(false);
    }
    
    const handle2FAToggle = () => {
        setIs2faEnabled(!is2faEnabled);
        toast({
            title: is2faEnabled ? "2FA Disabled" : "2FA Enabled",
            description: `Two-Factor Authentication has been ${is2faEnabled ? 'disabled' : 'enabled'}.`,
        })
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
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Admin Settings</h1>
        <p className="text-muted-foreground">
          Manage your administrator account and platform preferences.
        </p>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bell /> Notifications
                </CardTitle>
                <CardDescription>
                    Choose which notifications you want to receive.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="app-updates" className="font-medium">Approval Queue Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified when new applications need your approval.</p>
                    </div>
                    <Switch
                        id="app-updates"
                        checked={notifications.approvalQueue}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, approvalQueue: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="high-risk" className="font-medium">High-Risk Application Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified when a high-risk application is flagged.</p>
                    </div>
                    <Switch
                        id="high-risk"
                        checked={notifications.highRisk}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, highRisk: checked}))}
                    />
                </div>
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Lock /> Security
                </CardTitle>
                <CardDescription>
                Manage your account and platform security settings.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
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
                    <Card>
                        <CardHeader className="p-4">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <ShieldCheck /> Two-Factor Authentication
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-2">
                             <p className="text-sm text-muted-foreground">
                                2FA is currently {is2faEnabled ? <span className="text-green-500 font-semibold">enabled</span> : 'disabled'}.
                             </p>
                             <Button className="w-full" onClick={handle2FAToggle}>
                                {is2faEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                             </Button>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="p-4">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Timer /> Session Management
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-2">
                            <Label htmlFor="session-timeout">Auto-logout duration (minutes)</Label>
                            <Input id="session-timeout" type="number" value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} />
                            <p className="text-xs text-muted-foreground">Automatically log out users after a period of inactivity.</p>
                        </CardContent>
                    </Card>
                </div>
            </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download /> Data Export
            </CardTitle>
            <CardDescription>
              Download reports for auditing and records.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <Download className="mr-2 h-4 w-4" />
              Download Disbursement Report (Last 30 Days)
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="mr-2 h-4 w-4" />
              Download Coordinator List
            </Button>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Banknote /> Fund & Scheme Configuration
                </CardTitle>
                <CardDescription>
                    Set global rules for disbursements.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="max-payout">Maximum Payout per Transaction</Label>
                    <Input id="max-payout" type="number" placeholder="e.g., 50000" />
                     <p className="text-sm text-muted-foreground">
                        Set a ceiling for single disbursal amounts.
                    </p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
