
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, PlusCircle, Share2, UserCheck, ShieldCheck, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useState, Fragment } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialWorkflows = [
    {
        id: 'standard',
        title: 'Standard Application Workflow',
        steps: [
            { title: "Application Submitted", icon: Share2 },
            { title: "Coordinator Review", icon: UserCheck },
            { title: "Admin Approval", icon: ShieldCheck },
            { title: "Fund Disbursal", icon: Landmark },
        ]
    },
    {
        id: 'high-value',
        title: 'High-Value Disbursal Workflow',
        steps: [
            { title: "Application Submitted", icon: Share2 },
            { title: "Coordinator Review", icon: UserCheck },
            { title: "Admin Approval", icon: ShieldCheck },
            { title: "Super Admin Signature", icon: ShieldCheck },
            { title: "Fund Disbursal", icon: Landmark },
        ]
    }
];


const WorkflowNode = ({ title, icon: Icon }: { title: string, icon: React.ElementType }) => (
    <div className="flex flex-col items-center">
        <div className="rounded-lg border bg-card p-4 shadow-sm w-48 text-center">
            <div className="flex justify-center mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                </div>
            </div>
            <p className="font-medium text-sm">{title}</p>
        </div>
    </div>
);

const Arrow = () => (
    <div className="flex-1 flex justify-center items-center py-4 lg:py-0 lg:px-4 min-w-8 lg:min-w-16">
        <div className="w-full border-t-2 border-dashed lg:w-0 lg:border-l-2 lg:h-full lg:min-h-16"></div>
    </div>
);

export default function WorkflowsPage() {
    const [workflows, setWorkflows] = useState(initialWorkflows);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newWorkflowName, setNewWorkflowName] = useState('');

    const handleAddWorkflow = () => {
        if (!newWorkflowName.trim()) return;

        const newWorkflow = {
            id: newWorkflowName.toLowerCase().replace(/\s+/g, '-'),
            title: newWorkflowName,
            steps: [
                { title: "Application Submitted", icon: Share2 },
                { title: "Coordinator Review", icon: UserCheck },
                { title: "Fund Disbursal", icon: Landmark },
            ]
        };

        setWorkflows(prev => [...prev, newWorkflow]);
        setNewWorkflowName('');
        setIsDialogOpen(false);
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
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="grid gap-2">
                        <CardTitle>Approval Workflow Builder</CardTitle>
                        <CardDescription>
                            Visually create and manage approval workflows for different schemes.
                        </CardDescription>
                    </div>
                     <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                             <Button size="sm" className="ml-auto gap-1">
                                <PlusCircle className="h-4 w-4" />
                                Add New Workflow
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Create New Workflow</DialogTitle>
                                <DialogDescription>
                                    Give your new workflow a name. You can add steps later.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Name
                                    </Label>
                                    <Input 
                                        id="name" 
                                        value={newWorkflowName}
                                        onChange={(e) => setNewWorkflowName(e.target.value)}
                                        className="col-span-3" 
                                        placeholder="e.g., Scholarship Approval"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button onClick={handleAddWorkflow} disabled={!newWorkflowName.trim()}>Create Workflow</Button>
                            </DialogFooter>
                        </DialogContent>
                     </Dialog>
                </CardHeader>
                <CardContent className="space-y-8">
                    {workflows.map((workflow, index) => (
                        <div key={workflow.id}>
                            <Card className="bg-muted/30">
                                <CardHeader>
                                    <CardTitle className="text-lg">{workflow.title}</CardTitle>

                                </CardHeader>
                                <CardContent className="flex flex-col lg:flex-row lg:flex-wrap items-center justify-start gap-4 p-6">
                                    {workflow.steps.map((step, stepIndex) => (
                                        <Fragment key={step.title}>
                                            <WorkflowNode title={step.title} icon={step.icon} />
                                            {stepIndex < workflow.steps.length - 1 && <Arrow />}
                                        </Fragment>
                                    ))}
                                </CardContent>
                            </Card>
                            {index < workflows.length - 1 && <Separator className="my-8" />}
                        </div>
                    ))}
                     {workflows.length === 0 && (
                        <div className="text-center text-muted-foreground py-12">
                            <p>No workflows created yet.</p>
                            <p>Click "Add New Workflow" to get started.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
