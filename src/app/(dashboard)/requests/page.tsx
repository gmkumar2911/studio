"use client";

import React, { useState } from 'react';
import { MOCK_REQUESTS, MOCK_CUSTOMERS } from '@/lib/mock-data';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Search, Filter, Download, Plus, MoreVertical, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from '@/stores/authStore';

export default function RequestsListPage() {
  const { role } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">Service Requests</h1>
          <p className="text-slate-500 font-medium">Manage and process active intake cases</p>
        </div>
        <div className="flex items-center gap-3">
          {(role === 'ADMIN' || role === 'TEAM_LEAD') && (
            <Button variant="outline" className="h-10 font-bold border-slate-200">
              <Download className="mr-2 h-4 w-4" /> Export CSV
            </Button>
          )}
          <Button className="h-10 bg-secondary hover:bg-secondary/90 shadow-md font-bold">
            <Plus className="mr-2 h-4 w-4" /> Create Request
          </Button>
        </div>
      </div>

      <div className="sticky top-0 z-20 flex flex-wrap items-center gap-4 bg-white/80 p-4 rounded-xl border border-slate-200 backdrop-blur-md shadow-sm">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input 
            placeholder="Search by SR Number or Customer Name..." 
            className="pl-10 h-10 border-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select defaultValue="all">
          <SelectTrigger className="w-[150px] h-10 border-slate-200">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="IN_REVIEW">In Review</SelectItem>
            <SelectItem value="PENDING_CUSTOMER">Pending Customer</SelectItem>
            <SelectItem value="RESOLVED">Resolved</SelectItem>
            <SelectItem value="CLOSED">Closed</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] h-10 border-slate-200">
            <SelectValue placeholder="Request Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Onboarding">Onboarding</SelectItem>
            <SelectItem value="KYC Refresh">KYC Refresh</SelectItem>
            <SelectItem value="Claims">Claims</SelectItem>
            <SelectItem value="Account Update">Account Update</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="ghost" className="text-slate-500 h-10 font-bold">Clear Filters</Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="w-12 text-center">
                <input type="checkbox" className="rounded border-slate-300" />
              </TableHead>
              <TableHead className="font-bold text-primary">SR Number</TableHead>
              <TableHead className="font-bold text-primary">Customer Name</TableHead>
              <TableHead className="font-bold text-primary">Type</TableHead>
              <TableHead className="font-bold text-primary">Status</TableHead>
              <TableHead className="font-bold text-primary">Priority</TableHead>
              <TableHead className="font-bold text-primary">Received</TableHead>
              <TableHead className="font-bold text-primary">SLA Due</TableHead>
              <TableHead className="font-bold text-primary">Exceptions</TableHead>
              <TableHead className="w-[60px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_REQUESTS.map((req) => {
              const customer = MOCK_CUSTOMERS.find(c => c.id === req.customerId);
              return (
                <TableRow key={req.id} className="group cursor-pointer hover:bg-slate-50/80 transition-colors">
                  <TableCell className="text-center" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" className="rounded border-slate-300" />
                  </TableCell>
                  <TableCell className="font-mono font-bold text-primary">{req.srNumber}</TableCell>
                  <TableCell className="font-semibold text-slate-700">{customer?.fullName}</TableCell>
                  <TableCell className="text-sm font-medium text-slate-600">{req.type}</TableCell>
                  <TableCell><StatusBadge status={req.status} /></TableCell>
                  <TableCell><PriorityBadge priority={req.priority} /></TableCell>
                  <TableCell className="text-xs text-slate-500 font-medium">10 May 2025</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                      <Timer className="h-3 w-3" /> 22h left
                    </div>
                  </TableCell>
                  <TableCell>
                    {req.exceptionCount > 0 ? (
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-black uppercase ring-1 ring-rose-200">
                        <AlertCircle className="h-3 w-3" /> {req.exceptionCount} Issues
                      </div>
                    ) : (
                      <span className="text-slate-400 text-xs">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/requests/${req.id}`}>
                        <MoreVertical className="h-4 w-4 text-slate-400" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between px-6 py-4 border-t bg-slate-50/50">
          <span className="text-sm text-slate-500 font-medium">Showing 1 to 3 of 128 requests</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 w-8 p-0" disabled>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-primary text-white border-primary">1</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">2</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">3</Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Timer({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}