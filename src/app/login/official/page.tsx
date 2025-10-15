
'use client';

import { useState } from 'react';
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
import {
  LogIn,
  Globe,
} from 'lucide-react';
import { useAuth, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { doc, getDoc } from 'firebase/firestore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const roleToPath: { [key: string]: string } = {
  beneficiary: '/dashboard/beneficiary',
  coordinator: '/dashboard/coordinator',
  admin: '/dashboard/admin',
  auditor: '/dashboard/auditor',
  'super-admin': '/dashboard/super-admin',
  profile: '/dashboard/profile'
};

export default function OfficialLoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userDocRef = doc(firestore, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        const userData = userDoc.data();
        const role = userData.role;
        const redirectPath = roleToPath[role] || '/dashboard';

        toast({
          title: "Login Successful",
          description: `Welcome ${role}. Redirecting to your dashboard...`,
        });

        router.push(redirectPath);

      } else {
        // Handle case where user exists in Auth but not in Firestore `users` collection.
        // This could be an error state or a non-official user trying to log in here.
        throw new Error("User profile not found. Please contact an administrator.");
      }

    } catch (error: any) {
      console.error("Error signing in:", error);
      let description = "Please check your credentials and try again.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        description = "Invalid email or password.";
      } else {
        description = error.message;
      }
      toast({
        variant: "destructive",
        title: "Login Failed",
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
          <CardTitle className="text-3xl font-headline animate-fade-in-up animation-delay-300">Official Login</CardTitle>
          <CardDescription className="animate-fade-in-up animation-delay-400">
            For Coordinators, Admins, and Auditors
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 animate-fade-in-up animation-delay-500">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your official email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input 
              id="password" 
              type="password" 
              placeholder="Enter your password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="transition-all duration-300 focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 animate-fade-in-up animation-delay-600">
          <Button className="w-full transform transition-transform duration-300 hover:scale-105" size="lg" onClick={handleLogin} disabled={loading}>
            <LogIn />
            {loading ? "Logging in..." : "Login"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Are you a beneficiary?{' '}
            <Link href="/login" className="font-medium text-primary underline hover:text-primary/80">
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
