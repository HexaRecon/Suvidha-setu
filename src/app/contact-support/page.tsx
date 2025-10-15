
import { SharedHeader } from '@/components/shared-header';
import { SharedFooter } from '@/components/shared-footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MessageSquare, Phone, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ContactSupportPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SharedHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/dashboard/beneficiary/settings">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Settings
                    </Link>
                </Button>
            </div>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-4xl font-bold">Contact Support</h1>
            <p className="mt-4 text-muted-foreground">We're here to help. Reach out to us through any of the channels below, or fill out the contact form.</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
             <Card className="flex flex-col items-center text-center">
                <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Mail className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4">Email Support</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">For non-urgent inquiries.</p>
                    <a href="mailto:support@suvidhasetu.gov.in" className="mt-2 block font-medium text-primary hover:underline">support@suvidhasetu.gov.in</a>
                </CardContent>
            </Card>
             <Card className="flex flex-col items-center text-center">
                <CardHeader>
                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Phone className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4">Phone Support</CardTitle>
                </CardHeader>
                <CardContent>
                     <p className="text-muted-foreground">For immediate assistance.</p>
                    <a href="tel:1800-123-4567" className="mt-2 block font-medium text-primary hover:underline">1800-123-4567</a>
                </CardContent>
            </Card>
             <Card className="flex flex-col items-center text-center">
                <CardHeader>
                     <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <MessageSquare className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4">Live Chat</CardTitle>
                </CardHeader>
                <CardContent>
                     <p className="text-muted-foreground">Chat with a support agent now.</p>
                     <Button className="mt-2">Start Chat</Button>
                </CardContent>
            </Card>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <Card>
                <CardHeader>
                    <CardTitle>Send us a Message</CardTitle>
                    <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" placeholder="Your Name" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" type="email" placeholder="Your Email" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" placeholder="What is your message about?" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Please describe your issue in detail." rows={6} />
                    </div>
                    <Button className="w-full">Submit Ticket</Button>
                </CardContent>
            </Card>
          </div>

        </div>
      </main>
      <SharedFooter />
    </div>
  );
}
