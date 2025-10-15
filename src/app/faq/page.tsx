
import { SharedHeader } from '@/components/shared-header';
import { SharedFooter } from '@/components/shared-footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const faqItems = [
    {
        question: "What is Suvidha Setu?",
        answer: "Suvidha Setu is a secure, transparent, and intelligent Direct Benefit Transfer (DBT) platform designed to streamline the delivery of social welfare schemes and benefits directly to citizens."
    },
    {
        question: "How do I apply for a scheme?",
        answer: "First, register as a beneficiary on the login page. Once logged in, navigate to your dashboard where you will see a list of available schemes. You can click 'Apply Now' on any scheme you are eligible for and fill out the application form."
    },
    {
        question: "What documents do I need to apply?",
        answer: "The required documents vary depending on the scheme. Common documents include an Aadhaar card for identity verification, a caste certificate for specific schemes, and bank account details for the fund transfer. The application form will specify exactly what is needed for each scheme."
    },
    {
        question: "How can I track the status of my application?",
        answer: "On your beneficiary dashboard, there is a section called 'My Applications & Fund History'. This table shows the real-time status of all your applications, including 'Pending', 'Approved', 'Rejected', and fund disbursal details."
    },
    {
        question: "Is my data safe on this platform?",
        answer: "Yes. We prioritize security with end-to-end encryption, multi-factor authentication for officials, and a blockchain-inspired immutable ledger for financial transactions to ensure your data is protected and all actions are transparent."
    },
    {
        question: "What is AI Fraud Detection?",
        answer: "Our platform uses an advanced AI model to analyze application data and transaction patterns in real-time. It assigns a risk score to each application, helping officials identify and prevent potential fraud before it happens."
    },
    {
        question: "I have an issue with my application. How can I raise a grievance?",
        answer: "On your beneficiary dashboard, there is an action button to 'Submit a Grievance'. This will take you to a form where you can describe your issue. Our AI system will analyze the sentiment of your grievance to help prioritize it for resolution."
    }
];

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SharedHeader />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl px-4 py-16">
            <div className="mb-8">
                <Button variant="outline" asChild>
                    <Link href="/dashboard/beneficiary/settings">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Settings
                    </Link>
                </Button>
            </div>
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold">Frequently Asked Questions</h1>
            <p className="mt-4 text-muted-foreground">Find answers to common questions about the Suvidha Setu platform.</p>
          </div>

          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-left text-lg hover:no-underline">
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="prose prose-lg max-w-none text-muted-foreground">
                            {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
          </div>
        </div>
      </main>
      <SharedFooter />
    </div>
  );
}
