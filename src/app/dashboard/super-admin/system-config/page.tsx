
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function SystemConfigPage() {
    const [riskThreshold, setRiskThreshold] = useState("85");
    const [aiModel, setAiModel] = useState("gemini-1.5-pro");
    const [sessionTimeout, setSessionTimeout] = useState("30");
    const [logRetention, setLogRetention] = useState("365");
    const [loginAttempts, setLoginAttempts] = useState("5");

    const { toast } = useToast();

    const handleSave = () => {
        // In a real application, you would send this data to a backend service.
        // For this prototype, we'll just show a success message.
        toast({
            title: "Configuration Saved",
            description: "Your system settings have been updated successfully.",
        });
    };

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
                    <CardTitle>System Configuration</CardTitle>
                    <CardDescription>
                        Manage global system settings and parameters. Changes here may impact the entire platform.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium">AI & Fraud Detection</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="risk-threshold">High-Risk Threshold (%)</Label>
                                <Input id="risk-threshold" type="number" value={riskThreshold} onChange={(e) => setRiskThreshold(e.target.value)} />
                                <p className="text-sm text-muted-foreground">Applications with a risk score above this value will be flagged as high-risk.</p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="ai-model">Fraud Detection Model</Label>
                                <Select value={aiModel} onValueChange={setAiModel}>
                                    <SelectTrigger id="ai-model">
                                        <SelectValue placeholder="Select a model" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="gemini-1.5-pro">Gemini 1.5 Pro (Recommended)</SelectItem>
                                        <SelectItem value="text-bison-002">PaLM 2 (Legacy)</SelectItem>
                                    </SelectContent>
                                </Select>
                                <p className="text-sm text-muted-foreground">The underlying AI model used for risk analysis.</p>
                            </div>
                        </div>
                    </div>
                    <Separator/>
                     <div className="space-y-4">
                        <h3 className="text-lg font-medium">Session & Security</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                                <Input id="session-timeout" type="number" value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} />
                                <p className="text-sm text-muted-foreground">Automatically log out users after this period of inactivity.</p>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="login-attempts">Login Attempts Threshold</Label>
                                <Input id="login-attempts" type="number" value={loginAttempts} onChange={(e) => setLoginAttempts(e.target.value)} />
                                <p className="text-sm text-muted-foreground">Lock account after this many failed login attempts.</p>
                            </div>
                        </div>
                    </div>
                    <Separator/>
                     <div className="space-y-4">
                        <h3 className="text-lg font-medium">Audit & Logging</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="log-retention">Audit Log Retention (days)</Label>
                                <Input id="log-retention" type="number" value={logRetention} onChange={(e) => setLogRetention(e.target.value)} />
                                <p className="text-sm text-muted-foreground">How long to store immutable audit trail records.</p>
                            </div>
                        </div>
                    </div>
                     <Separator/>
                    <div className="flex justify-end">
                        <Button onClick={handleSave}>
                            <Save className="mr-2 h-4 w-4" />
                            Save Configuration
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
