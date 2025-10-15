
'use client';

import { useState, useEffect } from 'react';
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
  HelpCircle,
  LifeBuoy,
  Lock,
  MessageSquare,
  ArrowLeft,
  ShieldCheck,
  Bell,
  Download,
  Eye,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';


export default function BeneficiarySettingsPage() {
    const { toast } = useToast();
    
    const [is2faEnabled, setIs2faEnabled] = useState(false);
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
    const [notifications, setNotifications] = useState({
        applicationUpdates: true,
        paymentAlerts: true,
        documentReminders: false,
    });
    const [privacy, setPrivacy] = useState({
        profileVisibility: 'private',
        dataSharing: false,
    });

    const dashboardPath = '/dashboard/beneficiary';

    const handle2FAToggle = () => {
        setIs2faEnabled(!is2faEnabled);
        toast({
            title: is2faEnabled ? "2FA Disabled" : "2FA Enabled",
            description: `Two-Factor Authentication has been ${is2faEnabled ? 'disabled' : 'enabled'}.`,
        })
    }
    
    const handleChangePassword = () => {
        toast({
            title: "Password Changed",
            description: "Your password has been updated successfully.",
        });
        setIsPasswordDialogOpen(false);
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
        <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings, security, and platform preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card>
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
                        <Label htmlFor="app-updates" className="font-medium">Application Status Updates</Label>
                        <p className="text-sm text-muted-foreground">Get notified when your application status changes</p>
                    </div>
                    <Switch
                        id="app-updates"
                        checked={notifications.applicationUpdates}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, applicationUpdates: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="payment-alerts" className="font-medium">Payment Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified when funds are disbursed</p>
                    </div>
                    <Switch
                        id="payment-alerts"
                        checked={notifications.paymentAlerts}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, paymentAlerts: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="doc-reminders" className="font-medium">Document Reminders</Label>
                        <p className="text-sm text-muted-foreground">Reminders for missing or expiring documents</p>
                    </div>
                    <Switch
                        id="doc-reminders"
                        checked={notifications.documentReminders}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, documentReminders: checked}))}
                    />
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Lock /> Security
                </CardTitle>
                <CardDescription>
                Manage your account security settings.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye /> Privacy
            </CardTitle>
            <CardDescription>
              Control your data privacy and visibility settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Profile Visibility</Label>
              <Select value={privacy.profileVisibility} onValueChange={(value) => setPrivacy(prev => ({...prev, profileVisibility: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="private">Private (Only me)</SelectItem>
                  <SelectItem value="coordinators">Coordinators only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="data-sharing">Allow Data Sharing</Label>
                <p className="text-sm text-muted-foreground">Share anonymized data for research</p>
              </div>
              <Switch
                id="data-sharing"
                checked={privacy.dataSharing}
                onCheckedChange={(checked) => setPrivacy(prev => ({...prev, dataSharing: checked}))}
              />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download /> Data Export
            </CardTitle>
            <CardDescription>
              Download your application data and documents.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              <Download className="mr-2 h-4 w-4" />
              Download My Applications
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Download className="mr-2 h-4 w-4" />
              Download My Documents
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <LifeBuoy /> Help &amp; Support
        </CardTitle>
        <CardDescription>
            Need help? Find answers to your questions here.
        </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/faq">
            <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted h-full">
                <HelpCircle className="h-6 w-6 text-primary" />
                <div>
                    <h3 className="font-semibold">FAQs</h3>
                    <p className="text-sm text-muted-foreground">Find answers to common questions.</p>
                </div>
            </div>
        </Link>
        <Link href="/contact-support">
            <div className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted h-full">
                <MessageSquare className="h-6 w-6 text-primary" />
                <div>
                    <h3 className="font-semibold">Contact Support</h3>
                    <p className="text-sm text-muted-foreground">Get in touch with our support team.</p>
                </div>
            </div>
        </Link>
        </CardContent>
    </Card>
    </div>
  );
}
