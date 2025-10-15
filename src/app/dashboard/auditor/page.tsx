
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ledgerData, districts } from '@/lib/data';
import { Download, BotMessageSquare, Shield, Loader2, BarChart2, PieChart, Search, FileText, ArrowLeft } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { generateAnomalyReport, AnomalyReportOutput, explainableAIFraudInsights, ExplainableAIFraudInsightsOutput } from '@/ai/flows/mock-flows';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Pie, Cell } from 'recharts';
import { ChartContainer, ChartTooltipContent, ChartLegendContent } from '@/components/ui/chart';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';


const initialAuditorStats = {
  transactionsAudited: 125890,
  anomaliesFound: 214,
  reportsGenerated: 42,
  insightsUsed: 78,
};

const highRiskCases = [
    { id: 'APP-0817', name: 'Aarav Sharma', details: 'Multiple applications from same IP, bank account previously flagged.' },
    { id: 'APP-0921', name: 'Geeta Devi', details: 'Address mismatch, unusually high number of applications for the same household.'},
    { id: 'APP-0755', name: 'Sanjay Verma', details: 'Documents appear digitally altered, rapid resubmission after rejection.'}
]

const chartDataByDistrict = [
  { name: "Chennai", value: 400 },
  { name: "Coimbatore", value: 300 },
  { name: "Madurai", value: 200 },
  { name: "Tiruchirappalli", value: 278 },
  { name: "Salem", value: 189 },
];

const chartDataByScheme = [
  { name: 'PoA Rules', value: 45, fill: 'var(--color-scheme1)' },
  { name: 'Inter-Caste', value: 25, fill: 'var(--color-scheme2)' },
  { name: 'Victim Comp', value: 15, fill: 'var(--color-scheme3)' },
  { name: 'Other', value: 15, fill: 'var(--color-scheme4)' },
]

const chartConfig = {
    value: {
        label: "Value",
    },
    'PoA Rules': {
        label: "PoA Rules",
        color: "hsl(var(--chart-1))",
    },
    'Inter-Caste': {
        label: "Inter-Caste",
        color: "hsl(var(--chart-2))",
    },
    'Victim Comp': {
        label: "Victim Comp",
        color: "hsl(var(--chart-3))",
    },
    Other: {
        label: "Other",
        color: "hsl(var(--chart-4))",
    },
     scheme1: {
        label: "PoA Rules",
        color: "hsl(var(--chart-1))",
    },
    scheme2: {
        label: "Inter-Caste",
        color: "hsl(var(--chart-2))",
    },
    scheme3: {
        label: "Victim Comp",
        color: "hsl(var(--chart-3))",
    },
    scheme4: {
        label: "Other",
        color: "hsl(var(--chart-4))",
    },
}

export default function AuditorDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [auditorStats, setAuditorStats] = useState(initialAuditorStats);
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportResult, setReportResult] = useState<AnomalyReportOutput | null>(null);
  const [reportParams, setReportParams] = useState({ timeframe: 'last-30-days', district: 'all' });
  const [isInsightDialogOpen, setIsInsightDialogOpen] = useState(false);
  const [isGeneratingInsight, setIsGeneratingInsight] = useState(false);
  const [insightResult, setInsightResult] = useState<ExplainableAIFraudInsightsOutput | null>(null);
  const [selectedCase, setSelectedCase] = useState(highRiskCases[0]);
  const { toast } = useToast();
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = useMemo(() => [
    { name: 'Transactions Audited', value: auditorStats.transactionsAudited.toLocaleString('en-IN'), icon: FileText },
    { name: 'Anomalies Found', value: auditorStats.anomaliesFound.toLocaleString('en-IN'), icon: Shield },
    { name: 'Reports Generated', value: auditorStats.reportsGenerated.toLocaleString('en-IN'), icon: BarChart2 },
    { name: 'Explainable AI Insights', value: auditorStats.insightsUsed.toLocaleString('en-IN'), icon: BotMessageSquare },
  ], [auditorStats]);

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    setReportResult(null);
    try {
        const result = await generateAnomalyReport({
            timeframe: reportParams.timeframe.replace(/-/g, ' '),
            ...(reportParams.district !== 'all' && { district: reportParams.district })
        });
        setReportResult(result);
    } catch (e) {
        toast({
            variant: "destructive",
            title: "Report Generation Failed",
            description: "The AI model could not generate the report. Please try again."
        });
    } finally {
        setIsGeneratingReport(false);
    }
  };
  
  const handleGenerateInsight = async (caseDetails: string) => {
    setIsGeneratingInsight(true);
    setInsightResult(null);
    try {
        const result = await explainableAIFraudInsights({ caseDetails });
        setInsightResult(result);
        setAuditorStats(prev => ({ ...prev, insightsUsed: prev.insightsUsed + 1}));
    } catch(e) {
         toast({
            variant: "destructive",
            title: "Insight Generation Failed",
            description: "The AI model could not provide insights. Please try again."
        });
    } finally {
        setIsGeneratingInsight(false);
    }
  }


  return (
    <div className="space-y-8">
        <div>
            <Button variant="outline" asChild>
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
        </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon as LucideIcon;
          return (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {isLoading ? <Skeleton className="h-8 w-1/2" /> : <div className="text-2xl font-bold">{stat.value}</div>}
              </CardContent>
            </Card>
          );
        })}
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Transaction Volume by District</CardTitle>
                 <CardDescription>Last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <Skeleton className="h-64 w-full" /> : (
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartDataByDistrict}>
                      <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                      <Tooltip content={<ChartTooltipContent />} cursor={{fill: 'hsl(var(--muted))'}} />
                      <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
                )}
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Anomalous Activity by Scheme</CardTitle>
                 <CardDescription>Last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center">
                 {isLoading ? <Skeleton className="h-64 w-64 rounded-full" /> : (
                 <ChartContainer
                    config={chartConfig}
                    className="mx-auto aspect-square h-full max-h-[250px]"
                >
                    <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                             <Tooltip content={<ChartTooltipContent hideLabel />} />
                             <Pie data={chartDataByScheme} dataKey="value" nameKey="name">
                                {chartDataByScheme.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                             </Pie>
                         </PieChart>
                    </ResponsiveContainer>
                 </ChartContainer>
                 )}
                  <p className="text-xs text-muted-foreground text-center mt-2">Distribution of flagged activities</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="grid gap-2">
              <CardTitle>Immutable Ledger</CardTitle>
              <CardDescription>
                Searchable and filterable blockchain-style transaction log.
              </CardDescription>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-grow">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search logs..." className="pl-8" />
                </div>
                <Button size="sm" variant="outline" className="w-full sm:w-auto gap-1">
                <Download className="h-4 w-4" />
                Export
                </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Risk</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? Array.from({length:3}).map((_,i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-6 w-12" /></TableCell>
                        </TableRow>
                    )) : ledgerData.map((entry) => (
                    <TableRow key={entry.hash}>
                        <TableCell className="font-mono text-xs whitespace-nowrap">
                        {entry.timestamp}
                        </TableCell>
                        <TableCell>
                        <Badge variant="outline">{entry.type}</Badge>
                        </TableCell>
                        <TableCell>{entry.details}</TableCell>
                        <TableCell>
                        <Badge
                            variant={
                            entry.risk === 'High' ? 'destructive' : entry.risk === 'Low' ? 'secondary' : 'outline'
                            }
                        >
                            {entry.risk}
                        </Badge>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
            <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <BotMessageSquare className="h-5 w-5" />
                Explainable AI
                </CardTitle>
                <CardDescription>
                Get AI reasoning for high-risk flags.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Select onValueChange={(value) => setSelectedCase(highRiskCases.find(c => c.id === value) || highRiskCases[0])}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a high-risk case..." />
                    </SelectTrigger>
                    <SelectContent>
                        {highRiskCases.map(c => (
                            <SelectItem key={c.id} value={c.id}>{c.id} ({c.name})</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Dialog open={isInsightDialogOpen} onOpenChange={setIsInsightDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="w-full" onClick={() => handleGenerateInsight(selectedCase.details)}>
                           <BotMessageSquare className="mr-2 h-4 w-4" /> Get AI Insights
                        </Button>
                    </DialogTrigger>
                     <DialogContent>
                        <DialogHeader>
                            <DialogTitle>AI Reasoning for {selectedCase.id}</DialogTitle>
                            <DialogDescription>
                                This is the AI's analysis of why this case was flagged as high-risk.
                            </DialogDescription>
                        </DialogHeader>
                         {isGeneratingInsight ? (
                            <div className="flex items-center justify-center p-8 space-x-2">
                                <Loader2 className="h-6 w-6 animate-spin" />
                                <p>Analyzing...</p>
                            </div>
                        ) : insightResult ? (
                            <div className="rounded-lg border bg-secondary/50 p-4 space-y-2 mt-4 text-sm">
                                <p className="font-semibold text-destructive">AI Analysis:</p>
                                <p className="text-muted-foreground">{insightResult.reasoning}</p>
                            </div>
                        ) : (
                             <div className="text-center p-8 text-muted-foreground">
                                Click "Get AI Insights" to generate the analysis.
                            </div>
                        )}
                    </DialogContent>
                </Dialog>

            </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">Anomaly & Fraud Report</CardTitle>
                    <CardDescription>
                        Use AI to generate a report on anomalous platform activity.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Timeframe</Label>
                        <Select value={reportParams.timeframe} onValueChange={(val) => setReportParams(p => ({...p, timeframe: val}))}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="last-7-days">Last 7 days</SelectItem>
                                <SelectItem value="last-30-days">Last 30 days</SelectItem>
                                <SelectItem value="last-90-days">Last 90 days</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>District</Label>
                        <Select value={reportParams.district} onValueChange={(val) => setReportParams(p => ({...p, district: val}))}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Districts</SelectItem>
                                {districts.map(d => (
                                    <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-full" onClick={handleGenerateReport}>
                                Generate Report
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl">
                             <DialogHeader>
                                <DialogTitle>AI Anomaly Report</DialogTitle>
                                <DialogDescription>
                                    Report for "{reportParams.timeframe.replace(/-/g, ' ')}" in "{reportParams.district}"
                                </DialogDescription>
                            </DialogHeader>
                            {isGeneratingReport ? (
                                <div className="flex items-center justify-center p-12 space-x-2">
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                    <p>Generating Report...</p>
                                </div>
                            ) : reportResult ? (
                                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-4">
                                    <h3 className="font-semibold">Report Summary</h3>
                                    <p className="text-sm text-muted-foreground p-4 bg-muted rounded-lg">{reportResult.reportSummary}</p>
                                    <h3 className="font-semibold">Flagged Transactions</h3>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Transaction ID</TableHead>
                                                <TableHead>Risk Score</TableHead>
                                                <TableHead>Reason</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {reportResult.flaggedTransactions.map(tx => (
                                                <TableRow key={tx.transactionId}>
                                                    <TableCell className="font-mono text-xs">{tx.transactionId}</TableCell>
                                                    <TableCell>
                                                        <Badge variant={tx.riskScore > 75 ? 'destructive' : 'secondary'}>{tx.riskScore}%</Badge>
                                                    </TableCell>
                                                    <TableCell className="text-xs">{tx.reason}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            ) : (
                               <div className="text-center p-12 text-muted-foreground">
                                    Click "Generate Report" again to start.
                                </div>
                            )}
                        </DialogContent>
                     </Dialog>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
