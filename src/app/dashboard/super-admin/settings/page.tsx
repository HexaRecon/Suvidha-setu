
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
  Globe,
  Palette,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ThemeToggle } from '@/components/theme-toggle';


export default function SuperAdminSettingsPage() {
    const { toast } = useToast();
    const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
    const [notifications, setNotifications] = useState({
        newUser: true,
        securityAlerts: true,
    });
    const [is2faEnabled, setIs2faEnabled] = useState(true);

    const dashboardPath = '/dashboard/super-admin';
    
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
        <h1 className="text-2xl sm:text-3xl font-bold">Super Admin Settings</h1>
        <p className="text-muted-foreground">
          Manage your super administrator account and platform-wide preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Lock /> Security
                </CardTitle>
                <CardDescription>
                Manage your personal account security.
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

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bell /> Notification Preferences
                </CardTitle>
                <CardDescription>
                    Choose which system-level notifications you want to receive.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="new-user" className="font-medium">New User Registration</Label>
                        <p className="text-sm text-muted-foreground">Get notified when a new user registers on the platform.</p>
                    </div>
                    <Switch
                        id="new-user"
                        checked={notifications.newUser}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, newUser: checked}))}
                    />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <Label htmlFor="security-alerts" className="font-medium">Critical Security Alerts</Label>
                        <p className="text-sm text-muted-foreground">e.g., A new Super Admin is added, multiple failed logins.</p>
                    </div>
                    <Switch
                        id="security-alerts"
                        checked={notifications.securityAlerts}
                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, securityAlerts: checked}))}
                    />
                </div>
            </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette /> Theme
            </CardTitle>
            <CardDescription>
              Choose your preferred interface theme.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Toggle between light and dark mode.</p>
            <ThemeToggle />
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
