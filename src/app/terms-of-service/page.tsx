
import { SharedHeader } from '@/components/shared-header';
import { SharedFooter } from '@/components/shared-footer';

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SharedHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <h1 className="font-headline text-4xl font-bold">Terms of Service</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="prose prose-lg mt-8 max-w-none">
            <p>
              Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Suvidha Setu platform (the "Service") operated by the Government.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">2. Description of Service</h2>
            <p>
              Suvidha Setu is a Direct Benefit Transfer (DBT) platform designed to facilitate the delivery of benefits under various government schemes to eligible citizens. The platform provides features for application, verification, fund disbursal, and grievance redressal.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">3. User Accounts</h2>
            <p>
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service. You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">4. User Responsibilities</h2>
            <p>
              You agree not to use the Service:
            </p>
            <ul>
              <li>For any unlawful purpose.</li>
              <li>To solicit others to perform or participate in any unlawful acts.</li>
              <li>To submit false or misleading information.</li>
              <li>To upload or transmit viruses or any other type of malicious code.</li>
              <li>To interfere with or circumvent the security features of the Service.</li>
            </ul>

            <h2 className="font-headline text-2xl font-bold mt-8">5. Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are and will remain the exclusive property of the Government and its licensors.
            </p>
            
            <h2 className="font-headline text-2xl font-bold mt-8">6. Limitation of Liability</h2>
            <p>
              In no event shall the Government, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">7. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">8. Changes</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms of Service on this page.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">9. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at support@suvidhasetu.gov.in.
            </p>
          </div>
        </div>
      </main>
      <SharedFooter />
    </div>
  );
}
