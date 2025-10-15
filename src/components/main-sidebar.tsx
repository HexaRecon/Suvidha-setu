
"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  Settings,
  User,
  LogOut,
  Briefcase,
  Building,
  UserCheck,
  Shield,
} from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { SuvidhaSetuLogo } from "./icons"
import { useUser, useAuth } from "@/firebase"
import { Skeleton } from "./ui/skeleton"
import React from 'react';


const allMenuItems = [
  { href: "/dashboard/beneficiary", icon: User, label: "Beneficiary", roles: ["beneficiary"] },
  { href: "/dashboard/coordinator", icon: Briefcase, label: "Coordinator", roles: ["coordinator"] },
  { href: "/dashboard/admin", icon: Building, label: "State Admin", roles: ["admin"] },
  { href: "/dashboard/auditor", icon: UserCheck, label: "Auditor", roles: ["auditor"] },
  { href: "/dashboard/super-admin", icon: Shield, label: "Super Admin", roles: ["super-admin"] },
]

export function MainSidebar() {
  const pathname = usePathname()
  const router = useRouter();
  const { isUserLoading } = useUser();
  const auth = useAuth();
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate loading for role detection
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  // Determine role from URL path for reliable navigation
  const getRoleFromPath = (path: string): string => {
    const roleSegment = path.split('/')[2];
    const isValidRole = allMenuItems.some(item => item.href.includes(roleSegment));
    return isValidRole ? roleSegment : 'beneficiary';
  }

  const userRole = getRoleFromPath(pathname);

  const settingsPath = `/dashboard/${userRole}/settings`;

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
    }
    router.push('/login');
  }

  // Filter menu items based on user role
  const displayMenuItems = allMenuItems.filter(item => {
    // Super admin sees all admin-related dashboards
    if (userRole === 'super-admin') {
        return item.roles.includes('super-admin') || item.roles.includes('admin') || item.roles.includes('coordinator') || item.roles.includes('auditor');
    }
    // Beneficiaries only see their own dashboard
    if (userRole === 'beneficiary') {
        return item.roles.includes('beneficiary');
    }
    // Other roles see their own dashboard
    return item.roles.includes(userRole);
  });


  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <div className="flex w-full items-center gap-2 p-2">
            <SuvidhaSetuLogo className="size-8 shrink-0 text-primary"/>
            <span className="font-headline text-xl">Suvidha Setu</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarGroupLabel>Dashboards</SidebarGroupLabel>
          {isLoading || isUserLoading ? (
            <div className="p-2 space-y-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-2 p-2">
                  <Skeleton className="h-5 w-5 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
              ))}
            </div>
          ) : (
            displayMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  as="a"
                  href={item.href}
                  isActive={pathname.startsWith(item.href) && !pathname.includes('settings')}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator/>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton as="a" href={settingsPath} isActive={pathname.endsWith('/settings')} tooltip={{children: "Settings"}}>
                    <Settings/>
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip={{children: "Logout"}}>
                    <LogOut/>
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
