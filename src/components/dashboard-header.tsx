
'use client';
import {
  Bell,
  Search,
  LogOut,
  User,
  Settings,
} from 'lucide-react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from './ui/sidebar';
import { ThemeToggle } from './theme-toggle';
import { usePathname, useRouter } from 'next/navigation';
import { SuvidhaSetuLogo } from './icons';
import { useUser, useAuth } from '@/firebase';
import Link from 'next/link';

function getBreadcrumb(pathname: string) {
    const parts = pathname.split('/').filter(p => p && p !== 'dashboard');
    if(parts.length === 0) return "Dashboard";
    return parts.map(p => p.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())).join(' / ');
}

// Mock user data for different roles
const fakeUserData: { [key: string]: any } = {
  beneficiary: { name: 'Beneficiary User', role: 'beneficiary' },
  coordinator: { name: 'Anjali Sharma', role: 'coordinator' },
  admin: { name: 'Admin User', role: 'admin' },
  auditor: { name: 'Auditor User', role: 'auditor' },
  'super-admin': { name: 'Super Admin', role: 'super-admin' },
};


export function DashboardHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();

  const getRoleFromPath = (path: string): string => {
    const roleSegment = path.split('/')[2];
    return fakeUserData[roleSegment] ? roleSegment : 'beneficiary';
  }

  const userRole = getRoleFromPath(pathname);
  const userData = fakeUserData[userRole];
  
  const settingsPath = `/dashboard/${userRole}/settings`;
  const breadcrumb = getBreadcrumb(pathname);

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
    }
    router.push('/login');
  }

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <div className="md:hidden">
            <SuvidhaSetuLogo className="h-6 w-6" />
        </div>
        <SidebarTrigger className="hidden md:flex" />
        <h1 className="text-xl font-semibold tracking-tight">{breadcrumb}</h1>
      </div>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="relative ml-auto flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search..."
            className="w-full rounded-lg bg-card pl-8 md:w-[200px] lg:w-[320px]"
          />
        </div>
        <ThemeToggle />
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.photoURL || undefined} alt="User avatar" />
                <AvatarFallback>{getInitials(user?.displayName || userData?.name)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{userData?.name || 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile">
                <User className="mr-2 h-4 w-4"/>
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={settingsPath}>
                <Settings className="mr-2 h-4 w-4"/>
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4"/>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
