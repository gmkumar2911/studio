"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MOCK_AGENT_METRICS } from '@/lib/mock-data';
import { Bot, CheckCircle2, XCircle, Timer, Activity, Zap, TrendingUp, History } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const latencyData = [
  { time: '09:00', classifier: 1.2, extractor: 2.1, validation: 0.8 },
  { time: '10:00', classifier: 1.5, extractor: 2.8, validation: 1.0 },
  { time: '11:00', classifier: 1.1, extractor: 2.4, validation: 0.7 },
  { time: '12:00', classifier: 1.4, extractor: 2.6, validation: 0.9 },
  { time: '13:00', classifier: 1.3, extractor: 2.2, validation: 0.8 },
];

export default function AgentsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">AI Agent Monitor</h1>
          <p className="text-slate-500 font-medium">Real-time health and performance metrics for DocIntake agents</p>
        </div>
        <Badge className="bg-emerald-100 text-emerald-700 font-black uppercase tracking-widest px-4 py-1 animate-pulse">
          <Activity className="mr-2 h-4 w-4" /> System Healthy
        </Badge>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {MOCK_AGENT_METRICS.map((agent) => (
          <Card key={agent.id} className="border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <CardHeader className="p-4 bg-slate-50/50 border-b flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-black text-primary uppercase tracking-wider">{agent.name}</CardTitle>
              <div className={`h-2.5 w-2.5 rounded-full ${agent.status === 'UP' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-rose-500'}`} />
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Avg Latency</p>
                  <div className="flex items-center gap-1.5">
                    <Timer className="h-4 w-4 text-blue-500" />
                    <span className="text-xl font-black text-slate-800">{agent.avgLatency}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Success Rate</p>
                  <div className="flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span className="text-xl font-black text-slate-800">{agent.successRate}</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Runs Today</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-600">{agent.runsToday}</span>
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b py-4">
            <CardTitle className="text-lg font-bold">Agent Latency (ms)</CardTitle>
            <CardDescription>Performance trends over the last 4 hours</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={latencyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 10}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                  <Line type="monotone" dataKey="classifier" stroke="#1B3A6B" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Classifier" />
                  <Line type="monotone" dataKey="extractor" stroke="#0D9488" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Extractor" />
                  <Line type="monotone" dataKey="validation" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Validation" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4 border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b py-4">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-slate-400" /> Recent Runs
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableBody>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <TableRow key={i} className="hover:bg-slate-50 border-b">
                    <TableCell className="py-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-primary">RUN-2025-A{i}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Extractor Agent</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center ${i % 3 === 0 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                        {i % 3 === 0 ? <XCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <span className="text-xs font-bold text-slate-600">1.4s</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}