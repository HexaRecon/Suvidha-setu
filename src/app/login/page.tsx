
'use client';

import { useState, useRef, useEffect } from 'react';
import { SuvidhaSetuLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Globe, LogIn } from 'lucide-react';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { doc, setDoc } from 'firebase/firestore';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// This is a dummy domain to append to phone numbers to make them valid "emails" for Firebase Auth.
const DUMMY_EMAIL_DOMAIN = 'suvidhasetu.in';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const cardContentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | string>('auto');

  useEffect(() => {
    if (cardContentRef.current) {
        // We set a fixed height to allow for smooth transition, then set it back to auto
        const resizeObserver = new ResizeObserver(() => {
            if (cardContentRef.current) {
                setContentHeight(cardContentRef.current.scrollHeight);
            }
        });
        resizeObserver.observe(cardContentRef.current);
        
        // Initial set
        setContentHeight(cardContentRef.current.scrollHeight);

        // Disconnect after transition
        const timer = setTimeout(() => setContentHeight('auto'), 300);
        
        return () => {
            resizeObserver.disconnect();
            clearTimeout(timer);
        };
    }
  }, [isSignUp]);


  const handleAuthAction = async () => {
    if (!auth || !firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Firebase is not initialized. Please try again later.",
        });
        return;
    }
    // Validate phone number
    if (!/^\d{10}$/.test(phoneNumber)) {
      toast({
        variant: "destructive",
        title: "Invalid Phone Number",
        description: "Please enter a valid 10-digit phone number.",
      });
      return;
    }

    if (isSignUp) {
        if (!name.trim()) {
            toast({ variant: "destructive", title: "Name Required", description: "Please enter your full name." });
            return;
        }
        // Aadhaar validation: 12 digits, not starting with 0 or 1
        if (!/^[2-9]{1}[0-9]{11}$/.test(aadhaarNumber)) {
            toast({ variant: "destructive", title: "Invalid Aadhaar", description: "Please enter a valid 12-digit Aadhaar number." });
            return;
        }
    }


    setLoading(true);
    const email = `${phoneNumber}@${DUMMY_EMAIL_DOMAIN}`;

    try {
      let userCredential;
      if (isSignUp) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create a single comprehensive user document in `/users`
        const userDocRef = doc(firestore, "users", user.uid);
        const userData = {
            id: user.uid,
            email: user.email, // Dummy email
            role: "beneficiary",
            name: name,
            phoneNumber: phoneNumber,
            aadhaarNumber: aadhaarNumber,
            dateOfBirth: null, // To be filled in profile
            address: '',       // To be filled in profile
        };
        await setDoc(userDocRef, userData);

        toast({
          title: "Account Created",
          description: "You have been successfully registered. Welcome!",
        });
        router.push('/dashboard/beneficiary'); 
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: "Login Successful",
          description: "Welcome back!",
        });
        router.push('/dashboard/beneficiary');
      }
    } catch (error: any) {
      let description = "An unexpected error occurred.";
      switch (error.code) {
        case 'auth/email-already-in-use':
          description = 'This phone number is already registered. Please log in.';
          break;
        case 'auth/invalid-email':
          description = 'The phone number format is invalid. Please check and try again.';
          break;
        case 'auth/weak-password':
          description = 'The password is too weak. Please use at least 6 characters.';
          break;
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          description = 'Invalid phone number or password. Please try again.';
          break;
        default:
          description = error.message || "An authentication error occurred.";
      }
      toast({
        variant: "destructive",
        title: isSignUp ? "Sign Up Failed" : "Login Failed",
        description,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-background to-secondary p-4 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-5"></div>
      <Card className="w-full max-w-md shadow-2xl animate-fade-in-up">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 animate-fade-in-up animation-delay-200">
            <SuvidhaSetuLogo className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline animate-fade-in-up animation-delay-300">Beneficiary Portal</CardTitle>
          <CardDescription className="animate-fade-in-up animation-delay-400">
            {isSignUp ? 'Create your account to get started.' : 'Login to access your dashboard.'}
          </CardDescription>
        </CardHeader>
        <div 
            ref={cardContentRef}
            className="overflow-hidden transition-all duration-300 ease-in-out"
            style={{ height: contentHeight }}
        >
            <CardContent className="space-y-4 animate-fade-in-up animation-delay-500">
                <div 
                    className="space-y-2 transition-all duration-300"
                    style={{
                        maxHeight: isSignUp ? '1000px' : '0',
                        opacity: isSignUp ? 1 : 0,
                        overflow: 'hidden',
                        visibility: isSignUp ? 'visible' : 'hidden'
                    }}
                    aria-hidden={!isSignUp}
                >
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading || !isSignUp}
                    className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">10-Digit Phone Number</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="This will be your username"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    disabled={loading}
                    maxLength={10}
                    className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div 
                    className="space-y-2 transition-all duration-300"
                    style={{
                        maxHeight: isSignUp ? '1000px' : '0',
                        opacity: isSignUp ? 1 : 0,
                        overflow: 'hidden',
                        visibility: isSignUp ? 'visible' : 'hidden'
                    }}
                    aria-hidden={!isSignUp}
                >
                    <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
                    <Input
                    id="aadhaarNumber"
                    type="text"
                    placeholder="Enter 12-digit Aadhaar number"
                    value={aadhaarNumber}
                    onChange={(e) => setAadhaarNumber(e.target.value)}
                    disabled={loading || !isSignUp}
                    maxLength={12}
                    className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Minimum 6 characters" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                  />
                </div>
            </CardContent>
        </div>
        <CardFooter className="flex flex-col gap-4 pt-4 animate-fade-in-up animation-delay-600">
          <Button className="w-full transform transition-transform duration-300 hover:scale-105" size="lg" onClick={handleAuthAction} disabled={loading}>
            <LogIn />
            {loading ? (isSignUp ? "Creating Account..." : "Logging in...") : (isSignUp ? "Sign Up" : "Login")}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{' '}
            <button onClick={() => setIsSignUp(!isSignUp)} className="font-medium text-primary underline hover:text-primary/80">
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>

          <Separator className="my-2" />

          <p className="text-center text-sm text-muted-foreground">
            Are you an official?{' '}
            <Link href="/login/official" className="font-medium text-primary underline hover:text-primary/80">
              Login here
            </Link>
          </p>

        </CardFooter>
      </Card>
      <p className="mt-8 text-sm text-muted-foreground animate-fade-in-up animation-delay-700">
        © {new Date().getFullYear()} Suvidha Setu. All rights reserved.
      </p>
    </div>
  );
}
