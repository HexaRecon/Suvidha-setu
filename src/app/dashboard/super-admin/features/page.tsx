
'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Bot, FileClock, Link2, LockKeyhole, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const features = [
    { id: 'ai-fraud-detection', label: 'AI Fraud Detection', description: 'Enable real-time fraud scoring for new applications.', icon: ShieldCheck, enabled: true },
    { id: 'ai-grievance-analysis', label: 'Grievance Sentiment Analysis', description: 'Automatically categorize and prioritize beneficiary grievances using AI.', icon: Bot, enabled: true },
    { id: 'whatsapp-notifications', label: 'WhatsApp Notifications', description: 'Send application status updates via WhatsApp.', icon: MessageCircle, enabled: false },
    { id: 'mfa-enforcement', label: 'Enforce MFA for Officials', description: 'Require Multi-Factor Authentication for all Admin, Auditor, and Coordinator roles.', icon: LockKeyhole, enabled: true },
    { id: 'blockchain-ledger', label: 'Blockchain Transaction Ledgering', description: 'Enable immutable, blockchain-style logging for all financial transactions. May impact performance.', icon: Link2, enabled: true },
    { id: 'auto-anomaly-reports', label: 'Automated Anomaly Reporting', description: 'Automatically generate and email weekly anomaly reports to all users with the Auditor role.', icon: FileClock, enabled: false },
]

export default function FeaturesPage() {
    const [toggles, setToggles] = useState(features.reduce((acc, f) => ({ ...acc, [f.id]: f.enabled }), {} as Record<string, boolean>));

    const handleToggle = (id: string, checked: boolean) => {
        setToggles(prev => ({ ...prev, [id]: checked }));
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
            <Card>
                <CardHeader>
                    <CardTitle>Feature Toggles</CardTitle>
                    <CardDescription>
                        Enable or disable platform features in real-time. Changes will be reflected globally.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div key={feature.id}>
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-4">
                                        <Icon className="h-6 w-6 text-primary mt-1" />
                                        <div>
                                            <Label htmlFor={feature.id} className="text-base font-medium">{feature.label}</Label>
                                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                                        </div>
                                    </div>
                                    <Switch
                                        id={feature.id}
                                        checked={toggles[feature.id]}
                                        onCheckedChange={(checked) => handleToggle(feature.id, checked)}
                                    />
                                </div>
                                {index < features.length - 1 && <Separator className="mt-6" />}
                            </div>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
    )
}
