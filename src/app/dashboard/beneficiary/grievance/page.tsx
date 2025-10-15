
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { analyzeGrievanceSentiment, GrievanceSentimentOutput } from '@/ai/flows/mock-flows';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Bot, Send } from 'lucide-react';
import Link from 'next/link';

const grievanceSchema = z.object({
  description: z.string().min(20, 'Please provide a detailed description of your grievance (at least 20 characters).'),
});

type GrievanceFormValues = z.infer<typeof grievanceSchema>;

export default function GrievancePage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [analysis, setAnalysis] = useState<GrievanceSentimentOutput | null>(null);
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const form = useForm<GrievanceFormValues>({
        resolver: zodResolver(grievanceSchema),
        defaultValues: {
        description: '',
        },
    });
    
    const { watch } = form;
    const description = watch('description');

    const handleAnalyze = async () => {
        if (!description || description.length < 20) {
            toast({
                variant: 'destructive',
                title: 'Text too short',
                description: 'Please enter at least 20 characters for analysis.',
            });
            return;
        }
        setIsSubmitting(true);
        try {
            const result = await analyzeGrievanceSentiment({ grievanceText: description });
            setAnalysis(result);
        } catch (error) {
            console.error('AI analysis failed:', error);
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: 'Could not analyze the grievance sentiment.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };


    const onSubmit = async (data: GrievanceFormValues) => {
        if (!user || !firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in to submit a grievance.' });
            return;
        }

        if (!analysis) {
            toast({ variant: 'destructive', title: 'Analysis Required', description: 'Please analyze the grievance before submitting.' });
            return;
        }

        setIsSubmitting(true);

        const grievanceData = {
            beneficiaryId: user.uid,
            submissionDate: new Date().toISOString(),
            status: 'Open',
            description: data.description,
            ...analysis, // Include sentiment analysis results
        };

        const grievancesCollectionRef = collection(firestore, `grievances`);

        addDoc(grievancesCollectionRef, grievanceData)
            .then(() => {
                toast({
                    title: 'Grievance Submitted',
                    description: 'Your grievance has been successfully submitted.',
                });
                router.push('/dashboard/beneficiary');
            })
            .catch(error => {
                 errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: grievancesCollectionRef.path,
                    operation: 'create',
                    requestResourceData: grievanceData
                 }));
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

  return (
    <div className="space-y-8">
        <div>
            <Button variant="outline" asChild>
                <Link href="/dashboard/beneficiary">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Submit a Grievance</CardTitle>
          <CardDescription>
            Use this form to report any issues or concerns you have. Our AI will analyze it for urgency.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Grievance Description</FormLabel>
                                <FormControl>
                                    <Textarea
                                    placeholder="Please describe your issue in detail here..."
                                    rows={8}
                                    {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     
                     {analysis && (
                        <Card className="bg-secondary/50">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Bot /> AI Analysis
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium">Sentiment</p>
                                    <Badge variant={analysis.sentimentLabel === 'Negative' ? 'destructive' : analysis.sentimentLabel === 'Positive' ? 'default' : 'secondary'}
                                    className={analysis.sentimentLabel === 'Positive' ? 'bg-green-600' : ''}
                                    >
                                        {analysis.sentimentLabel}
                                    </Badge>
                                </div>
                                <div className="space-y-1 text-right">
                                    <p className="text-sm font-medium">Priority</p>
                                    <Badge variant={analysis.escalationPriority === 'High' ? 'destructive' : analysis.escalationPriority === 'Medium' ? 'secondary' : 'outline'}>
                                        {analysis.escalationPriority}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                     )}

                    <div className="flex justify-between items-center">
                        <Button type="button" variant="outline" onClick={handleAnalyze} disabled={isSubmitting || !description || description.length < 20}>
                            <Bot className="mr-2 h-4 w-4" />
                            Analyze Sentiment
                        </Button>
                        <Button type="submit" disabled={isSubmitting || !analysis}>
                            <Send className="mr-2 h-4 w-4" />
                            {isSubmitting && !analysis ? 'Analyzing...' : isSubmitting ? 'Submitting...' : 'Submit Grievance'}
                        </Button>
                    </div>
                </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  );
}
