"use client";

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, UserPlus, ShieldAlert, FileCheck, Mail, Clock, Shield } from 'lucide-react';
import { MOCK_USERS } from '@/lib/mock-data';

export default function AdminPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">System Administration</h1>
          <p className="text-slate-500 font-medium">Configure workspace rules, users, and compliance checklists</p>
        </div>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-slate-100 p-1 gap-1">
          <TabsTrigger value="users" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold">User Management</TabsTrigger>
          <TabsTrigger value="checklist" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold">Checklist Config</TabsTrigger>
          <TabsTrigger value="sla" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold">SLA Settings</TabsTrigger>
          <TabsTrigger value="templates" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">Workspace Users</CardTitle>
                <CardDescription>Manage access and permissions for DocIntake AI</CardDescription>
              </div>
              <Button className="bg-primary hover:bg-primary/90 font-bold">
                <UserPlus className="mr-2 h-4 w-4" /> Invite User
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold text-primary">Name</TableHead>
                    <TableHead className="font-bold text-primary">Email</TableHead>
                    <TableHead className="font-bold text-primary">Role</TableHead>
                    <TableHead className="font-bold text-primary">Team</TableHead>
                    <TableHead className="font-bold text-primary">MFA</TableHead>
                    <TableHead className="text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_USERS.map((user) => (
                    <TableRow key={user.id} className="hover:bg-slate-50">
                      <TableCell className="font-bold text-slate-800">{user.name}</TableCell>
                      <TableCell className="text-slate-500 font-medium">{user.email}</TableCell>
                      <TableCell>
                        <Badge className={`font-black uppercase text-[9px] tracking-widest ${
                          user.role === 'ADMIN' ? 'bg-rose-100 text-rose-700' : 
                          user.role === 'TEAM_LEAD' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-600 font-bold text-xs uppercase tracking-wider">Operations</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-600 font-black text-[9px]">ACTIVE</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" className="font-bold text-secondary">Edit Role</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist">
          <div className="grid gap-6">
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 border-b flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold">Intake Checklist: KYC Refresh</CardTitle>
                  <CardDescription>Documents and data points required for validation</CardDescription>
                </div>
                <Button variant="outline" className="border-slate-200 font-bold">
                  <Plus className="mr-2 h-4 w-4" /> Add Item
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50">
                    <TableRow>
                      <TableHead className="font-bold text-primary">Document Category</TableHead>
                      <TableHead className="font-bold text-primary">Mandatory</TableHead>
                      <TableHead className="font-bold text-primary">Max Age</TableHead>
                      <TableHead className="font-bold text-primary">AI Logic</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-bold">Identity Proof</TableCell>
                      <TableCell><Badge className="bg-slate-900 font-black text-[9px]">REQUIRED</Badge></TableCell>
                      <TableCell className="text-slate-500 font-medium">N/A</TableCell>
                      <TableCell className="text-xs font-medium text-slate-500">Classification >= 95%</TableCell>
                      <TableCell className="text-right"><Button variant="ghost" className="h-8 w-8 p-0">...</Button></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-bold">Address Proof</TableCell>
                      <TableCell><Badge className="bg-slate-900 font-black text-[9px]">REQUIRED</Badge></TableCell>
                      <TableCell className="text-slate-500 font-medium">90 Days</TableCell>
                      <TableCell className="text-xs font-medium text-slate-500">Address Extraction Match</TableCell>
                      <TableCell className="text-right"><Button variant="ghost" className="h-8 w-8 p-0">...</Button></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sla">
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-lg font-bold">SLA Configuration</CardTitle>
              <CardDescription>Time-based triggers for escalation and breach alerts</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="font-bold text-primary">Request Type</TableHead>
                    <TableHead className="font-bold text-primary">Priority</TableHead>
                    <TableHead className="font-bold text-primary">Target Hours</TableHead>
                    <TableHead className="font-bold text-primary">Breach Action</TableHead>
                    <TableHead className="text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold">Onboarding</TableCell>
                    <TableCell><PriorityBadge priority="CRITICAL" /></TableCell>
                    <TableCell className="font-black text-slate-700">4 Hours</TableCell>
                    <TableCell className="text-slate-500 font-medium italic">Email to Team Lead</TableCell>
                    <TableCell className="text-right"><Button variant="ghost" size="sm" className="font-bold text-secondary">Modify</Button></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold">KYC Refresh</TableCell>
                    <TableCell><PriorityBadge priority="HIGH" /></TableCell>
                    <TableCell className="font-black text-slate-700">24 Hours</TableCell>
                    <TableCell className="text-slate-500 font-medium italic">Auto-Escalation to P1</TableCell>
                    <TableCell className="text-right"><Button variant="ghost" size="sm" className="font-bold text-secondary">Modify</Button></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TemplateCard title="KYC Discrepancy (Email)" type="KYC Refresh" channel="EMAIL" />
            <TemplateCard title="Missing Docs (SMS)" type="All Requests" channel="SMS" />
            <TemplateCard title="Request Approved (Email)" type="All Requests" channel="EMAIL" />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TemplateCard({ title, type, channel }: any) {
  return (
    <Card className="border-slate-200 shadow-sm hover:border-primary transition-all cursor-pointer">
      <CardHeader className="p-4 bg-slate-50/50 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-bold text-slate-800">{title}</CardTitle>
          {channel === 'EMAIL' ? <Mail className="h-4 w-4 text-blue-500" /> : <MessageSquare className="h-4 w-4 text-emerald-500" />}
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-2">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
          <span>Target: {type}</span>
          <span>v2.1</span>
        </div>
        <p className="text-xs text-slate-500 line-clamp-2 italic font-medium">"Dear {'{customer_name}'}, we require {'{missing_docs}'} to complete your request {'{sr_number}'}..."</p>
      </CardContent>
    </Card>
  );
}