
'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, KeyRound, PlusCircle, MoreVertical, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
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
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


const initialApiKeys = [
    { id: 'dk_live_******************a1b2', service: 'DigiLocker', created: '2024-01-15', status: 'Active' },
    { id: 'pk_live_******************c3d4', service: 'PayStack (Payouts)', created: '2023-11-20', status: 'Active' },
    { id: 'sk_live_******************e5f6', service: 'Twilio (SMS)', created: '2023-11-20', status: 'Active' },
    { id: 'sg_test_******************g7h8', service: 'SendGrid (Email)', created: '2024-05-01', status: 'Revoked' },
]

export default function ApiKeysPage() {
    const [keys, setKeys] = useState(initialApiKeys);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newKeyName, setNewKeyName] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const { toast } = useToast();

    const handleGenerateKey = () => {
        if (!newKeyName.trim()) return;
        setIsGenerating(true);

        // Simulate API call
        setTimeout(() => {
            const randomString = Math.random().toString(36).substring(2, 10);
            const newKey = {
                id: `sk_live_******************${randomString}`,
                service: newKeyName,
                created: new Date().toISOString().split('T')[0],
                status: 'Active',
            };
            setKeys(prev => [newKey, ...prev]);
            
            toast({
                title: "API Key Generated",
                description: `A new key for "${newKeyName}" has been created.`,
            });
            
            setIsGenerating(false);
            setNewKeyName('');
            setIsDialogOpen(false);
        }, 1000);
    };

    const handleRevokeKey = (keyId: string) => {
        setKeys(prev => prev.map(key => 
            key.id === keyId ? { ...key, status: 'Revoked' } : key
        ));
         toast({
            variant: "destructive",
            title: "API Key Revoked",
            description: `The selected key has been revoked.`,
        });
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
                        <CardTitle>API & Key Management</CardTitle>
                        <CardDescription>
                            Manage third-party API keys and service integrations.
                        </CardDescription>
                    </div>
                     <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm" className="ml-auto gap-1">
                                <PlusCircle className="h-4 w-4" />
                                Generate New Key
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Generate New API Key</DialogTitle>
                                <DialogDescription>
                                    Create a new key for a third-party service integration.
                                </DialogDescription>
                            </DialogHeader>
                             <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="service-name" className="text-right">
                                        Service
                                    </Label>
                                    <Input 
                                        id="service-name" 
                                        value={newKeyName}
                                        onChange={(e) => setNewKeyName(e.target.value)}
                                        className="col-span-3" 
                                        placeholder="e.g., DigiLocker, PayU"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button onClick={handleGenerateKey} disabled={isGenerating || !newKeyName.trim()}>
                                    {isGenerating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {isGenerating ? 'Generating...' : 'Generate Key'}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                     </Dialog>
                </CardHeader>
                <CardContent>
                   <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Public Key</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {keys.map((key) => (
                                <TableRow key={key.id}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <KeyRound className="h-4 w-4 text-muted-foreground"/> 
                                        {key.service}
                                    </TableCell>
                                    <TableCell><code className="font-mono">{key.id}</code></TableCell>
                                    <TableCell>{key.created}</TableCell>
                                    <TableCell>
                                        <Badge variant={key.status === 'Active' ? 'default' : 'destructive'} className={key.status === 'Active' ? 'bg-green-600' : ''}>
                                            {key.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" disabled={key.status === 'Revoked'}>
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem className="text-destructive" onClick={() => handleRevokeKey(key.id)}>
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Revoke Key
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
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
