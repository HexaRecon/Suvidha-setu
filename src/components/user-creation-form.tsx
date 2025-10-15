
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, writeBatch } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { districts } from '@/lib/data';

const userCreationSchema = z.object({
  name: z.string().min(2, 'Name is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  role: z.string().min(1, 'Role is required.'),
  districtId: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.role === 'coordinator' && !data.districtId) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'District is required for coordinators.',
            path: ['districtId'],
        });
    }
});


type UserCreationFormValues = z.infer<typeof userCreationSchema>;

interface UserCreationFormProps {
  allowedRoles: ('coordinator' | 'admin' | 'auditor')[];
  onUserCreated?: () => void;
}

const roleCollectionMap: { [key: string]: string } = {
    'admin': 'roles_admin',
    'auditor': 'roles_auditor',
    'coordinator': 'roles_district_coordinator',
};

export function UserCreationForm({ allowedRoles, onUserCreated }: UserCreationFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<UserCreationFormValues>({
    resolver: zodResolver(userCreationSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: allowedRoles.length === 1 ? allowedRoles[0] : '',
      districtId: '',
    },
  });
  
  const selectedRole = form.watch('role');

  const onSubmit = async (data: UserCreationFormValues) => {
    if (!firestore) return;
    setIsLoading(true);
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        const user = userCredential.user;

        const batch = writeBatch(firestore);

        // 1. Set the main user document in /users
        const userDocRef = doc(firestore, "users", user.uid);
        const userDocData = {
            id: user.uid,
            name: data.name,
            email: data.email,
            role: data.role,
            ...(data.role === 'coordinator' && { districtId: data.districtId }),
            phoneNumber: '',
            aadhaarNumber: '',
            dateOfBirth: null,
            address: '',
        };
        batch.set(userDocRef, userDocData);

        // 2. Set the role document in the corresponding roles_* collection
        const roleCollectionName = roleCollectionMap[data.role];
        if (roleCollectionName) {
            const roleDocRef = doc(firestore, roleCollectionName, user.uid);
            batch.set(roleDocRef, {
                email: data.email,
                name: data.name,
                ...(data.role === 'coordinator' && { districtId: data.districtId }),
            });
        }
        
        // Commit the batch
        batch.commit()
          .then(() => {
            toast({
                title: "User Created",
                description: `The account for ${data.name} has been created successfully.`,
            });
            onUserCreated?.();
            form.reset();
          })
          .catch((error) => {
             errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: 'batch-write', // path is tricky for batches, name it conceptually
                operation: 'create',
                requestResourceData: { user: userDocData }
             }));
          })
          .finally(() => {
            setIsLoading(false);
          });

    } catch (error: any) {
        console.error("Error creating user auth:", error);
        toast({
            variant: "destructive",
            title: "Auth Creation Failed",
            description: error.message || "Could not create user authentication.",
        });
        setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Enter the user's full name" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input {...field} type="email" placeholder="Enter the user's email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input {...field} type="password" placeholder="Create a temporary password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {allowedRoles.length > 1 ? (
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {allowedRoles.map((role) => (
                      <SelectItem key={role} value={role} className="capitalize">
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        ) : (
            <input type="hidden" {...form.register('role')} value={allowedRoles[0]} />
        )}
        
        {selectedRole === 'coordinator' && (
            <FormField
            control={form.control}
            name="districtId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>District</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a district" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {districts.map((district) => (
                      <SelectItem key={district.id} value={district.id}>
                        {district.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        )}


        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Creating User...' : 'Create User'}
        </Button>
      </form>
    </Form>
  );
}
