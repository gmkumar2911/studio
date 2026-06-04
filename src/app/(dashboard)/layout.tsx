"use client";

import React, { useEffect, useState } from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from "@/components/ui/sidebar";
import { LayoutDashboard, ClipboardList, FileText, AlertTriangle, MessageSquare, Bot, Settings, LogOut, ShieldCheck, Search, Bell, User as UserIcon, ChevronDown } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, role, logout, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isAuthenticated) {
      router.push('/login');
    }
  }, [isClient, isAuthenticated, router]);

  if (!isClient || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  const navItems = [
    { title: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { title: 'Service Requests', icon: ClipboardList, href: '/requests' },
    { title: 'Documents', icon: FileText, href: '/documents' },
    { title: 'Exceptions', icon: AlertTriangle, href: '/exceptions' },
    { title: 'Communications', icon: MessageSquare, href: '/communications' },
  ];

  const adminItems = [
    { title: 'AI Agents', icon: Bot, href: '/agents', roles: ['ADMIN', 'TEAM_LEAD'] },
    { title: 'Admin', icon: Settings, href: '/admin', roles: ['ADMIN'] },
  ];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r border-sidebar-border shadow-lg">
          <SidebarHeader className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary shadow-inner">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-sidebar-foreground">DocIntake AI</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/60">Operations</span>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="px-3">
            <SidebarGroup>
              <SidebarGroupLabel className="px-3 text-xs font-bold uppercase tracking-widest text-sidebar-foreground/40">Navigation</SidebarGroupLabel>
              <SidebarMenu>
                {navItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={pathname === item.href}
                      className={pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-secondary rounded-none" : "hover:bg-sidebar-accent/50"}
                    >
                      <Link href={item.href} className="flex items-center gap-3 py-2">
                        <item.icon className="h-5 w-5" />
                        <span className="font-medium">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>

            {(role === 'ADMIN' || role === 'TEAM_LEAD') && (
              <SidebarGroup className="mt-4">
                <SidebarGroupLabel className="px-3 text-xs font-bold uppercase tracking-widest text-sidebar-foreground/40">Management</SidebarGroupLabel>
                <SidebarMenu>
                  {adminItems.filter(item => !item.roles || item.roles.includes(role || '')).map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton 
                        asChild 
                        isActive={pathname === item.href}
                        className={pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-secondary rounded-none" : "hover:bg-sidebar-accent/50"}
                      >
                        <Link href={item.href} className="flex items-center gap-3 py-2">
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter className="p-4">
            <div className="rounded-lg bg-sidebar-accent/30 p-4 border border-sidebar-border">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 border border-sidebar-border">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="bg-sidebar-primary text-white">{user?.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="truncate text-sm font-semibold text-sidebar-foreground">{user?.name}</span>
                  <span className="text-xs font-medium text-sidebar-foreground/60">{role}</span>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-4 w-full justify-start gap-2 px-2 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white/80 px-8 backdrop-blur-md shadow-sm">
            <div className="flex flex-1 items-center gap-4">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Search by SR Number or Customer..." 
                  className="pl-10 h-10 border-slate-200 bg-slate-50 focus-visible:ring-secondary"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative text-slate-600 hover:bg-slate-100">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive animate-pulse" />
              </Button>
              
              <div className="h-6 w-px bg-slate-200" />
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 p-1 hover:bg-slate-100">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.avatar} />
                      <AvatarFallback>{user?.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="hidden flex-col items-start text-left md:flex">
                      <span className="text-sm font-semibold text-slate-700 leading-tight">{user?.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-tight">{role}</span>
                    </div>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <UserIcon className="mr-2 h-4 w-4" /> Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" /> System Preferences
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <div className="flex-1 overflow-auto p-8 bg-[#F8FAFC]">
            <div className="mx-auto w-full max-w-7xl">
              {children}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
