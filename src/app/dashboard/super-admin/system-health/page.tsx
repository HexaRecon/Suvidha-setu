
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, HeartPulse, CheckCircle, AlertTriangle, Server, Database, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

const initialHealthData = [
    { name: 'Auth API', status: 'Operational', icon: CheckCircle, color: 'text-green-500' },
    { name: 'Firestore DB', status: 'Operational', icon: CheckCircle, color: 'text-green-500' },
    { name: 'DigiLocker API', status: 'Operational', icon: CheckCircle, color: 'text-green-500' },
    { name: 'PayStack API', status: 'Operational', icon: CheckCircle, color: 'text-green-500' },
    { name: 'Twilio SMS Gateway', status: 'Operational', icon: CheckCircle, color: 'text-green-500' },
];

const generateLatency = (base: number) => base + Math.random() * 50 - 25;
const generateLoad = (base: number) => Math.min(100, Math.max(0, base + Math.random() * 10 - 5));

export default function SystemHealthPage() {
    const [healthData, setHealthData] = useState(initialHealthData);
    const [latencyData, setLatencyData] = useState([
        { name: 'Auth', latency: 85 }, { name: 'Firestore', latency: 120 }, { name: 'DigiLocker', latency: 450 },
        { name: 'PayStack', latency: 210 }, { name: 'Twilio', latency: 150 },
    ]);
    const [cpuLoad, setCpuLoad] = useState(35);
    const [dbConnections, setDbConnections] = useState(78);

    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate DigiLocker API degradation
            setHealthData(prev => prev.map(s => {
                if (s.name === 'DigiLocker API') {
                    const isDegraded = Math.random() > 0.8;
                    return {
                        ...s,
                        status: isDegraded ? 'Degraded Performance' : 'Operational',
                        icon: isDegraded ? AlertTriangle : CheckCircle,
                        color: isDegraded ? 'text-yellow-500' : 'text-green-500',
                    };
                }
                return s;
            }));

            setLatencyData(prev => prev.map(item => ({
                ...item,
                latency: Math.round(generateLatency(item.latency)),
            })));

            setCpuLoad(generateLoad(35));
            setDbConnections(Math.round(generateLoad(78)));

        }, 5000); // Update every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const chartConfig = {
      latency: { label: "Latency (ms)", color: "hsl(var(--primary))" },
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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <HeartPulse /> System Status
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                           <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                           Real-time status, updating every 5s.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {healthData.map(service => {
                            const Icon = service.icon;
                            return (
                                <div key={service.name} className="flex items-center justify-between">
                                    <span className="font-medium">{service.name}</span>
                                    <Badge variant={service.status === 'Operational' ? 'default' : 'destructive'} className={`${service.status === 'Operational' ? 'bg-green-600' : 'bg-yellow-500 text-black'}`}>
                                        <Icon className={`mr-2 h-3 w-3`} />
                                        {service.status}
                                    </Badge>
                                </div>
                            )
                        })}
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Live Resource Usage</CardTitle>
                        <CardDescription>Current server and database load, updating every 5s.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                               <p className="flex items-center gap-2 text-sm font-medium"><Server className="h-4 w-4 text-muted-foreground"/> CPU Load</p>
                               <p className="text-sm font-mono">{cpuLoad.toFixed(0)}%</p>
                            </div>
                            <Progress value={cpuLoad} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                               <p className="flex items-center gap-2 text-sm font-medium"><Database className="h-4 w-4 text-muted-foreground"/> Database Connections</p>
                               <p className="text-sm font-mono">{dbConnections} / 200</p>
                            </div>
                            <Progress value={(dbConnections / 200) * 100} />
                        </div>
                         <div className="space-y-2">
                            <div className="flex items-center justify-between">
                               <p className="flex items-center gap-2 text-sm font-medium"><Database className="h-4 w-4 text-muted-foreground"/> Firestore Document Reads</p>
                               <p className="text-sm font-mono">~{(4.2 + (Math.random() - 0.5)).toFixed(1)}k / hour</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>API Latency</CardTitle>
                    <CardDescription>Average response times over the last hour, updating every 5s.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={latencyData}>
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}ms`} />
                                <Tooltip content={<ChartTooltipContent />} cursor={{fill: 'hsl(var(--muted))'}} />
                                <Bar dataKey="latency" fill="var(--color-latency)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    )
}
