"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardList, UserCheck, AlertTriangle, Timer, ArrowUpRight, ArrowDownRight, MoreHorizontal, Eye } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { MOCK_REQUESTS } from '@/lib/mock-data';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';

const lineData = [
  { name: 'May 01', review: 12, pending: 8, resolved: 15, closed: 10 },
  { name: 'May 05', review: 18, pending: 12, resolved: 14, closed: 12 },
  { name: 'May 10', review: 15, pending: 20, resolved: 18, closed: 15 },
  { name: 'May 15', review: 22, pending: 18, resolved: 25, closed: 20 },
  { name: 'May 20', review: 30, pending: 25, resolved: 28, closed: 22 },
];

const pieData = [
  { name: 'Missing Doc', value: 45 },
  { name: 'Expired Doc', value: 25 },
  { name: 'Incomplete', value: 15 },
  { name: 'Duplicate', value: 10 },
  { name: 'Mismatch', value: 5 },
];

const COLORS = ['#1B3A6B', '#0D9488', '#2563EB', '#D97706', '#DC2626'];

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">Operations Overview</h1>
          <p className="text-slate-500 font-medium">Welcome back. Here's what's happening today.</p>
        </div>
        <Button className="bg-secondary hover:bg-secondary/90 shadow-md h-11 px-6 font-bold">
          Create New Request
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard 
          title="Open Requests" 
          value="128" 
          trend="+12%" 
          trendUp={true} 
          icon={ClipboardList} 
          description="Total active intake cases" 
        />
        <KpiCard 
          title="Pending Customer" 
          value="42" 
          trend="-5%" 
          trendUp={false} 
          icon={UserCheck} 
          description="Avg wait: 2.4 days" 
        />
        <KpiCard 
          title="Open Exceptions" 
          value="18" 
          trend="8 High P1" 
          trendUp={true} 
          icon={AlertTriangle} 
          description="Awaiting analyst review" 
          highlightTrend={true}
        />
        <KpiCard 
          title="SLA Breaches" 
          value="3" 
          trend="Alert" 
          trendUp={true} 
          icon={Timer} 
          description="Needs urgent attention" 
          alert={true}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50 py-4">
            <CardTitle className="text-lg font-bold">Requests by Status</CardTitle>
            <CardDescription>Historical trend over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend iconType="circle" />
                  <Line type="monotone" dataKey="review" stroke="#1B3A6B" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="In Review" />
                  <Line type="monotone" dataKey="pending" stroke="#D97706" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Pending" />
                  <Line type="monotone" dataKey="resolved" stroke="#0D9488" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Resolved" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="border-b bg-slate-50/50 py-4">
            <CardTitle className="text-lg font-bold">Exception Mix</CardTitle>
            <CardDescription>Top detected discrepancies</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend layout="vertical" align="right" verticalAlign="middle" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="border-b bg-slate-50/50 py-4 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold">Recent Service Requests</CardTitle>
            <CardDescription>Newly created and updated intake cases</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/requests">View all requests</Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="font-bold">SR Number</TableHead>
                <TableHead className="font-bold">Customer</TableHead>
                <TableHead className="font-bold">Type</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="font-bold">Priority</TableHead>
                <TableHead className="font-bold">SLA</TableHead>
                <TableHead className="font-bold text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_REQUESTS.map((req) => (
                <TableRow key={req.id} className="group hover:bg-slate-50/80 transition-colors">
                  <TableCell className="font-mono font-bold text-primary">{req.srNumber}</TableCell>
                  <TableCell className="font-medium text-slate-700">Priya Sharma</TableCell>
                  <TableCell className="text-slate-600">{req.type}</TableCell>
                  <TableCell><StatusBadge status={req.status} /></TableCell>
                  <TableCell><PriorityBadge priority={req.priority} /></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-emerald-600">22h 45m</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/requests/${req.id}`}>
                        <Eye className="h-4 w-4 text-slate-400 group-hover:text-primary" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function KpiCard({ title, value, trend, trendUp, icon: Icon, description, highlightTrend, alert }: any) {
  return (
    <Card className={`border-slate-200 shadow-sm ${alert ? 'border-l-4 border-l-destructive' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2 rounded-lg ${alert ? 'bg-destructive/10' : 'bg-primary/5'}`}>
            <Icon className={`h-5 w-5 ${alert ? 'text-destructive' : 'text-primary'}`} />
          </div>
          <div className={`flex items-center text-xs font-bold ${trendUp ? 'text-emerald-600' : 'text-rose-600'} ${highlightTrend ? 'bg-rose-50 px-2 py-0.5 rounded' : ''}`}>
            {trendUp ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
            {trend}
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">{title}</p>
          <p className="text-xs text-slate-500 font-medium mt-2">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}