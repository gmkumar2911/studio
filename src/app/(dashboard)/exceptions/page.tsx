"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MOCK_EXCEPTIONS } from '@/lib/mock-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { Button } from '@/components/ui/button';
import { Search, Filter, AlertCircle, Clock, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const agingData = [
  { bucket: '< 24h', count: 12 },
  { bucket: '1-3 days', count: 8 },
  { bucket: '3-7 days', count: 5 },
  { bucket: '7+ days', count: 2 },
];

export default function ExceptionsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">Exceptions Hub</h1>
          <p className="text-slate-500 font-medium">Resolve data discrepancies and missing requirements</p>
        </div>
        <div className="flex items-center gap-4">
          <Button className="bg-secondary hover:bg-secondary/90 font-bold shadow-md">
            Create Exception Task
          </Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Open" value="18" icon={AlertCircle} color="text-slate-700" />
        <StatCard title="P1 Critical" value="8" icon={AlertCircle} color="text-destructive" />
        <StatCard title="Breached SLA" value="3" icon={Clock} color="text-warning" />
        <StatCard title="Resolved Today" value="15" icon={CheckCircle2} color="text-success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b py-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">Open Exception Tasks</CardTitle>
                <CardDescription>Items requiring operations analyst intervention</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input placeholder="Search exceptions..." className="pl-10 h-9 border-slate-200" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-bold text-primary">ID</TableHead>
                  <TableHead className="font-bold text-primary">Type</TableHead>
                  <TableHead className="font-bold text-primary">Priority</TableHead>
                  <TableHead className="font-bold text-primary">Status</TableHead>
                  <TableHead className="font-bold text-primary">Age</TableHead>
                  <TableHead className="font-bold text-primary">SR Number</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_EXCEPTIONS.map((ex) => (
                  <TableRow key={ex.id} className="group cursor-pointer hover:bg-slate-50 transition-colors">
                    <TableCell className="font-bold text-slate-400 text-xs">#{ex.id}</TableCell>
                    <TableCell className="font-bold text-slate-800 text-sm">{ex.type}</TableCell>
                    <TableCell><PriorityBadge priority={ex.priority} /></TableCell>
                    <TableCell>
                      <Badge className="bg-blue-50 text-blue-700 border-blue-200 font-bold uppercase text-[9px]">
                        {ex.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs font-bold text-slate-500">2h 14m</TableCell>
                    <TableCell className="font-mono text-xs font-bold text-secondary">SR-2025-001</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b py-4">
            <CardTitle className="text-lg font-bold">Aging Exceptions</CardTitle>
            <CardDescription>Task volume by age bucket</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={agingData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="bucket" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                  <Tooltip cursor={{fill: '#F1F5F9'}} />
                  <Bar dataKey="count" fill="#1B3A6B" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <Card className="border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{title}</p>
            <h3 className={`text-2xl font-black ${color}`}>{value}</h3>
          </div>
          <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
            <Icon className={`h-5 w-5 ${color}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}