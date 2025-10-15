
import { SharedHeader } from '@/components/shared-header';
import { SharedFooter } from '@/components/shared-footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SharedHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <h1 className="font-headline text-4xl font-bold">Privacy Policy</h1>
          <p className="mt-4 text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="prose prose-lg mt-8 max-w-none">
            <p>
              Welcome to Suvidha Setu. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">1. Information We Collect</h2>
            <p>
              We may collect personal information from you in a variety of ways, including, but not limited to, when you register on the platform, submit an application, or fill out a form. The information we may collect includes:
            </p>
            <ul>
              <li><strong>Personal Identification Information:</strong> Name, Aadhaar number, date of birth, gender, etc.</li>
              <li><strong>Contact Information:</strong> Phone number, email address, mailing address.</li>
              <li><strong>Financial Information:</strong> Bank account details for Direct Benefit Transfer (DBT).</li>
              <li><strong>Official Documents:</strong> Caste certificate, marriage certificate, FIR copies, etc., as required by specific schemes.</li>
              <li><strong>Technical Data:</strong> IP address, browser type, operating system, and other usage details.</li>
            </ul>

            <h2 className="font-headline text-2xl font-bold mt-8">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul>
              <li>Create and manage your account.</li>
              <li>Process your applications for various government schemes.</li>
              <li>Verify your identity and documents through integrated services like Aadhaar and DigiLocker.</li>
              <li>Facilitate Direct Benefit Transfers (DBT) to your bank account.</li>
              <li>Communicate with you regarding your application status, updates, and grievances.</li>
              <li>Improve our platform and services.</li>
              <li>Detect and prevent fraud, security breaches, and other harmful activities.</li>
            </ul>

            <h2 className="font-headline text-2xl font-bold mt-8">3. Disclosure of Your Information</h2>
            <p>
              We do not sell, trade, or rent your personal identification information to others. We may share your information with the following third parties for the purposes described in this policy:
            </p>
            <ul>
              <li>Government departments and agencies involved in the schemes you apply for.</li>
              <li>Third-party service providers for OTP verification, document verification, and payment processing.</li>
              <li>Law enforcement or other government officials, as required by law.</li>
            </ul>

            <h2 className="font-headline text-2xl font-bold mt-8">4. Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">5. Your Rights</h2>
            <p>
              You have the right to access, update, or delete your personal information. You can do this through your account settings or by contacting our support team.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">6. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
            </p>

            <h2 className="font-headline text-2xl font-bold mt-8">7. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at support@suvidhasetu.gov.in.
            </p>
          </div>
        </div>
      </main>
      <SharedFooter />
    </div>
  );
}
