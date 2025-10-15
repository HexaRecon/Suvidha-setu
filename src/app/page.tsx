
'use client';
import { SuvidhaSetuLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  ArrowRight,
  BarChart,
  Bot,
  FileCheck,
  Landmark,
  ShieldCheck,
  User,
  Briefcase,
  Building,
  UserCheck,
  Lock,
  Eye,
  BrainCircuit,
  FilePen,
  ClipboardCheck,
  IndianRupee,
  Bell,
  Menu,
  LogIn,
  Shield,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Secure & Transparent',
    description:
      'Leveraging blockchain-inspired technology for immutable and transparent transaction ledgers.',
  },
  {
    icon: Bot,
    title: 'AI-Powered Fraud Detection',
    description:
      'Advanced AI to detect anomalies, prevent fraud, and ensure funds reach the right hands.',
  },
  {
    icon: FileCheck,
    title: 'Streamlined Verification',
    description:
      'Integration with Aadhaar and DigiLocker for quick and paperless KYC process.',
  },
  {
    icon: Landmark,
    title: 'Direct Benefit Transfer',
    description:
      'Ensuring timely and direct transfer of funds to beneficiary bank accounts.',
  },
  {
    icon: BarChart,
    title: 'Real-time Analytics',
    description:
      'Dashboards for all stakeholders to monitor fund flow and application status.',
  },
   {
    icon: IndianRupee,
    title: 'Multi-Scheme Support',
    description:
      'A flexible platform designed to manage various social welfare and incentive schemes.',
  },
];

const howItWorksSteps = [
  {
    icon: FilePen,
    title: 'Apply Online',
    description: 'Beneficiaries submit their applications through a simple, multi-lingual portal.',
  },
  {
    icon: ClipboardCheck,
    title: 'Verification',
    description: 'District Coordinators verify documents and eligibility with AI assistance.',
  },
  {
    icon: Landmark,
    title: 'Fund Disbursal',
    description: 'Admins approve funds, which are transferred directly to the beneficiary\'s account.',
  },
  {
    icon: Bell,
    title: 'Confirmation',
    description: 'Beneficiaries receive real-time SMS and in-app notifications upon fund receipt.',
  },
];

const stakeholders = [
  {
    icon: User,
    name: 'Beneficiary',
    description: 'Easy application tracking and direct access to funds.',
    color: 'text-sky-500'
  },
  {
    icon: Briefcase,
    name: 'Coordinator',
    description: 'Efficiently verify applications with AI-powered risk alerts.',
     color: 'text-amber-500'
  },
  {
    icon: Building,
    name: 'State Admin',
    description: 'Manage coordinators and approve fund disbursals securely.',
     color: 'text-rose-500'
  },
  {
    icon: UserCheck,
    name: 'Auditor',
    description: 'Access immutable ledgers and AI-generated anomaly reports.',
     color: 'text-teal-500'
  },
];

const pillars = [
    {
        icon: Lock,
        title: 'Unwavering Security',
        description: 'With end-to-end encryption, multi-factor authentication, and role-based access control, we ensure that every transaction and piece of data is protected against unauthorized access.',
    },
    {
        icon: Eye,
        title: 'Radical Transparency',
        description: 'Our blockchain-inspired immutable ledger provides a tamper-proof record of all transactions. Every stakeholder can trace the journey of funds, building unparalleled trust.',
    },
    {
        icon: BrainCircuit,
        title: 'Embedded Intelligence',
        description: 'We harness the power of AI to proactively detect fraud, analyze sentiment in grievances, and provide actionable insights, ensuring the system is not just efficient, but smart.',
    },
];

const demoDashboards = [
    { href: "/dashboard/beneficiary", icon: User, label: "Beneficiary Dashboard" },
    { href: "/dashboard/coordinator", icon: Briefcase, label: "Coordinator Dashboard" },
    { href: "/dashboard/admin", icon: Building, label: "State Admin Dashboard" },
    { href: "/dashboard/auditor", icon: UserCheck, label: "Auditor Dashboard" },
    { href: "/dashboard/super-admin", icon: Shield, label: "Super Admin Dashboard" },
];

export default function HomePage() {
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const handleDemoLogin = async () => {
    if (!auth) {
        toast({ variant: 'destructive', title: 'Error', description: 'Authentication service not available.'});
        return;
    }
    setIsDemoLoading(true);
    
    const email = 'auditor@suvidhasetu.in';
    const password = 'password';

    const login = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast({ title: 'Demo Login Successful', description: 'Redirecting to the Auditor Dashboard...'});
            router.push('/dashboard/auditor');
        } catch (error) {
            console.error("Demo login failed:", error);
            toast({ variant: 'destructive', title: 'Demo Login Failed', description: 'Could not log in with the demo account.'});
        } finally {
            setIsDemoLoading(false);
        }
    }

    try {
        // First, try to create the user. This will fail if the user already exists.
        await createUserWithEmailAndPassword(auth, email, password);
        // If creation is successful, log in.
        await login();
    } catch (error: any) {
        // If the error is that the user already exists, that's fine. Just log them in.
        if (error.code === 'auth/email-already-in-use') {
            await login();
        } else {
            // For any other creation error, show a message.
            console.error("Demo user creation failed:", error);
            toast({ variant: 'destructive', title: 'Demo Setup Failed', description: 'Could not create the demo user account.'});
            setIsDemoLoading(false);
        }
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
       <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <SuvidhaSetuLogo className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-semibold">
              Suvidha Setu
            </span>
          </Link>
          
          <nav className="hidden md:flex md:items-center md:gap-4 lg:gap-6">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Features</Link>
            <Link href="#stakeholders" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Stakeholders</Link>
            <Link href="#pillars" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Pillars</Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:flex">
                <Link href="/login">
                  Login / Register <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle Navigation</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle>
                        <Link href="/" className="flex items-center gap-2">
                            <SuvidhaSetuLogo className="h-8 w-8 text-primary" />
                            <span className="font-headline text-xl font-semibold">
                              Suvidha Setu
                            </span>
                        </Link>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-4 py-4">
                      <nav className="mt-8 flex flex-col gap-4">
                          <Link href="#features" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Features</Link>
                          <Link href="#stakeholders" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Stakeholders</Link>
                          <Link href="#pillars" className="text-lg font-medium text-foreground transition-colors hover:text-primary">Pillars</Link>
                      </nav>
                      <Button asChild className="mt-8">
                        <Link href="/login">Login / Register</Link>
                      </Button>
                  </div>
                </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
             <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5"></div>
            <h1 className="font-headline text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
              Ensuring Every Rupee Reaches the Rightful Hands
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
              A secure, transparent, and intelligent Direct Benefit Transfer
              platform for social welfare schemes.
            </p>
            <Button asChild size="lg" className="mt-8 shadow-lg shadow-primary/20">
              <Link href="/login">Get Started</Link>
            </Button>
          </div>
        </section>

        <section id="demo-dashboards" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center">
                    <p className="font-semibold text-primary">Demo Only</p>
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">
                       Quick Dashboard Access
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        Explore the different roles on the platform. No login required for this demo.
                    </p>
                </div>
                 <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {demoDashboards.map((dashboard) => {
                        const Icon = dashboard.icon;
                        return (
                            <Button key={dashboard.href} asChild variant="outline" size="lg" className="justify-start text-base h-16">
                                <Link href={dashboard.href}>
                                    <Icon className="mr-4 text-primary" />
                                    {dashboard.label}
                                </Link>
                            </Button>
                        )
                    })}
                </div>
            </div>
        </section>

        <section id="how-it-works" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                Simple, Fast, and Secure Process
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Our streamlined workflow ensures beneficiaries receive their funds without delay.
              </p>
            </div>
            <div className="relative mt-12">
              <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-0.5 bg-border md:block" aria-hidden="true"></div>
              <div className="grid grid-cols-1 gap-y-12 gap-x-8 md:grid-cols-2 lg:grid-cols-4">
                {howItWorksSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="flex flex-col items-center text-center">
                       <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background">
                         <Icon className="h-8 w-8 text-primary" />
                       </div>
                       <h3 className="mt-4 font-headline text-xl font-semibold">
                         {step.title}
                       </h3>
                       <p className="mt-2 text-muted-foreground">{step.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="rounded-lg bg-primary/10 p-8 md:p-12 border border-primary/20">
                    <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">
                        <div className="md:col-span-2">
                             <h2 className="font-headline text-3xl font-bold text-primary">
                                Explore with Demo Access
                            </h2>
                            <p className="mt-4 text-lg text-primary/80">
                                For judicial members and oversight committees, we offer a one-click demo login. Experience the platform's transparency and auditing tools with a read-only Auditor account.
                            </p>
                        </div>
                        <div className="flex items-center justify-center">
                             <Button size="lg" className="w-full md:w-auto shadow-lg" onClick={handleDemoLogin} disabled={isDemoLoading}>
                                 {isDemoLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin"/> : <LogIn className="mr-2 h-5 w-5"/>}
                                 {isDemoLoading ? 'Logging In...' : 'Login as Judge/Auditor'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="features" className="bg-secondary/50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                Platform Features
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Built with cutting-edge technology to be reliable, secure, and
                user-friendly.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="transform text-center transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    <CardHeader className="items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="pt-2 font-headline text-xl font-semibold">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="stakeholders" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">
                        For Every Stakeholder
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        A unified platform that empowers everyone involved in the DBT process.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {stakeholders.map((stakeholder) => {
                        const Icon = stakeholder.icon;
                        return (
                            <div key={stakeholder.name} className="flex items-start gap-4 rounded-lg border border-transparent p-4 transition-colors hover:border-primary/20 hover:bg-primary/5">
                                <Icon className={`mt-1 h-8 w-8 shrink-0 ${stakeholder.color}`} />
                                <div>
                                    <h3 className="font-headline text-lg font-semibold">{stakeholder.name}</h3>
                                    <p className="text-muted-foreground">{stakeholder.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

        <section id="pillars" className="bg-secondary/50 py-16 md:py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center">
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">
                        Our Core Pillars
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        The principles that guide our mission for a trustworthy DBT ecosystem.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {pillars.map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                             <Card key={pillar.title} className="text-left">
                                <CardHeader className="flex-row items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <Icon className="h-6 w-6"/>
                                    </div>
                                    <div>
                                     <CardTitle className="font-headline text-xl font-semibold">{pillar.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{pillar.description}</p>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>


      </main>

      <footer className="border-t bg-background">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Suvidha Setu. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy-policy"
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

    