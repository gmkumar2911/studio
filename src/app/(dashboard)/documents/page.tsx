"use client";

import React from 'react';
import { MOCK_DOCUMENTS, MOCK_REQUESTS } from '@/lib/mock-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { Button } from '@/components/ui/button';
import { Search, Filter, FileText, Download, Eye, MoreHorizontal, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function DocumentsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">Document Browser</h1>
          <p className="text-slate-500 font-medium">Cross-request document repository and search</p>
        </div>
        <Button variant="outline" className="h-10 border-slate-200 font-bold">
          <Download className="mr-2 h-4 w-4" /> Export Report
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Search by file name or document number..." className="pl-10 h-10 border-slate-200" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="h-10 border-slate-200 text-slate-600 font-bold">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
          <Button variant="ghost" className="text-slate-400 h-10 font-bold">Clear All</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-bold text-primary">File Name</TableHead>
              <TableHead className="font-bold text-primary">Category</TableHead>
              <TableHead className="font-bold text-primary w-[150px]">AI Confidence</TableHead>
              <TableHead className="font-bold text-primary">SR Number</TableHead>
              <TableHead className="font-bold text-primary">Status</TableHead>
              <TableHead className="font-bold text-primary">Uploaded</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_DOCUMENTS.map((doc) => (
              <TableRow key={doc.id} className="group hover:bg-slate-50 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/5 text-primary">
                      <FileText className="h-4 w-4" />
                    </div>
                    <span className="font-bold text-slate-800 text-sm truncate max-w-[200px]">{doc.fileName}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className="bg-slate-100 text-slate-700 border-slate-200 font-bold uppercase text-[9px] tracking-widest">
                    {doc.category}
                  </Badge>
                </TableCell>
                <TableCell><ConfidenceMeter value={doc.confidence} className="max-w-[120px]" /></TableCell>
                <TableCell>
                  <span className="font-mono text-xs font-bold text-secondary">SR-2025-001</span>
                </TableCell>
                <TableCell>
                  <DocumentStatus status={doc.status} />
                </TableCell>
                <TableCell className="text-xs text-slate-500 font-medium">10 May 2025</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-primary">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function DocumentStatus({ status }: { status: string }) {
  const config = {
    VALID: { label: 'Valid', color: 'text-emerald-600 bg-emerald-50 border-emerald-100', icon: CheckCircle2 },
    EXPIRED: { label: 'Expired', color: 'text-rose-600 bg-rose-50 border-rose-100', icon: XCircle },
    DUPLICATE: { label: 'Duplicate', color: 'text-amber-600 bg-amber-50 border-amber-100', icon: AlertTriangle },
    LOW_CONFIDENCE: { label: 'Review Req', color: 'text-blue-600 bg-blue-50 border-blue-100', icon: AlertTriangle },
  };

  const item = config[status as keyof typeof config] || config.LOW_CONFIDENCE;
  const Icon = item.icon;

  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[9px] font-black uppercase tracking-wider ${item.color}`}>
      <Icon className="h-3 w-3" /> {item.label}
    </div>
  );
}