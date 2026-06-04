"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { MOCK_REQUESTS, MOCK_CUSTOMERS, MOCK_DOCUMENTS, MOCK_EXCEPTIONS } from '@/lib/mock-data';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { PriorityBadge } from '@/components/ui/PriorityBadge';
import { ConfidenceMeter } from '@/components/ui/ConfidenceMeter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Phone, Calendar, Shield, Upload, Play, CheckCircle2, AlertTriangle, FileText, ChevronRight, MessageSquare, Clock, Edit2, RotateCcw, Send } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { useAuthStore } from '@/stores/authStore';

export default function RequestDetailPage() {
  const { id } = useParams();
  const request = MOCK_REQUESTS.find(r => r.id === id) || MOCK_REQUESTS[0];
  const customer = MOCK_CUSTOMERS.find(c => c.id === request.customerId) || MOCK_CUSTOMERS[0];
  const docs = MOCK_DOCUMENTS.filter(d => d.requestId === request.id);
  const exceptions = MOCK_EXCEPTIONS.filter(e => e.requestId === request.id);
  
  const [pipelineStep, setPipelineStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const { role } = useAuthStore();

  const runPipeline = () => {
    setIsRunning(true);
    setPipelineStep(1);
    const interval = setInterval(() => {
      setPipelineStep(prev => {
        if (prev >= 5) {
          clearInterval(interval);
          setIsRunning(false);
          return 5;
        }
        return prev + 1;
      });
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-700">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b bg-white -mx-8 px-8 py-6 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-black text-primary tracking-tight">{request.srNumber}</h1>
          <StatusBadge status={request.status} className="h-7 px-4 text-xs font-bold" />
          <PriorityBadge priority={request.priority} />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-slate-200">Reassign</Button>
          <Button variant="outline" className="border-slate-200">Close Case</Button>
          <Button className="bg-secondary hover:bg-secondary/90 font-bold px-6">Resolve & Approve</Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column (65%) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Customer Profile Card */}
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center gap-6 p-6 bg-slate-50/50">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-3xl font-black text-white shadow-lg">
                  {customer.fullName.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-slate-800">{customer.fullName}</h2>
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 font-bold border-blue-200 uppercase tracking-wider text-[10px]">
                      {customer.segment} SEGMENT
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
                    <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> {customer.email}</span>
                    <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> {customer.phone}</span>
                    <span className="flex items-center gap-2"><Shield className="h-4 w-4" /> {customer.idType}: {customer.maskedIdNumber}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Request Header Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <InfoBox label="Request Type" value={request.type} icon={FileText} />
            <InfoBox label="Intake Channel" value={request.channel} icon={Play} />
            <InfoBox label="Received Date" value="10 May, 2025" icon={Calendar} />
            <InfoBox 
              label="SLA Countdown" 
              value="22h 45m" 
              icon={Clock} 
              valueColor="text-emerald-600" 
              alert 
            />
          </div>

          {/* Document Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-primary">Inbound Documents</h3>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                <Upload className="mr-2 h-4 w-4" /> Upload Documents
              </Button>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {docs.map((doc) => (
                <Card key={doc.id} className="border-slate-200 shadow-sm hover:border-secondary transition-all">
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                          <FileText className="h-5 w-5 text-slate-500" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="truncate text-sm font-bold text-slate-800 leading-tight">{doc.fileName}</p>
                          <Badge className="mt-1 h-5 text-[10px] bg-slate-100 text-slate-600 border-slate-200">
                            {doc.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.status === 'EXPIRED' && (
                          <Badge variant="destructive" className="text-[9px] uppercase font-black px-1.5 py-0">Expired</Badge>
                        )}
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <ConfidenceMeter value={doc.confidence} />
                    <div className="flex items-center justify-between pt-2 border-t text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Doc #: {doc.docNumber || '—'}</span>
                      <span>Expiry: {doc.expiryDate || 'N/A'}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 p-6 cursor-pointer hover:bg-slate-50 hover:border-secondary transition-all group">
                <Upload className="h-8 w-8 text-slate-300 group-hover:text-secondary mb-2" />
                <p className="text-xs font-bold text-slate-400 group-hover:text-secondary uppercase tracking-widest">Click to browse or Drag & Drop</p>
              </div>
            </div>
          </div>

          {/* Checklist Validation */}
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-bold">Intake Checklist Validation</CardTitle>
                  <CardDescription>Automated check against compliance rules</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="font-bold border-slate-300">Run Validation</Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-black uppercase text-slate-400 border-b tracking-widest">
                    <th className="p-4 text-left">Requirement</th>
                    <th className="p-4 text-center">Mandatory</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-left">Details</th>
                  </tr>
                </thead>
                <tbody>
                  <ChecklistItem label="Identity Proof (Passport/ID)" required={true} status="valid" details="Verified via AI classification" />
                  <ChecklistItem label="Address Proof (Utility Bill)" required={true} status="warning" details="Submitted but low confidence" />
                  <ChecklistItem label="Income Statement (Last 3m)" required={false} status="missing" details="Not submitted" />
                  <ChecklistItem label="KYC Application Form" required={true} status="valid" details="E-signed & verified" />
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (35%) */}
        <div className="lg:col-span-4 space-y-8">
          {/* AI Pipeline Status */}
          <Card className="border-slate-200 shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Bot className="h-5 w-5 text-secondary" /> AI Agent Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Button 
                onClick={runPipeline} 
                disabled={isRunning}
                className="w-full bg-secondary hover:bg-secondary/90 shadow-lg font-bold h-11"
              >
                {isRunning ? "Pipeline Running..." : "Execute AI Pipeline"}
              </Button>
              
              <div className="space-y-4">
                <PipelineStep label="Classifying Documents" step={1} current={pipelineStep} />
                <PipelineStep label="Extracting Key Data" step={2} current={pipelineStep} />
                <PipelineStep label="Validating Checklist" step={3} current={pipelineStep} />
                <PipelineStep label="Detecting Exceptions" step={4} current={pipelineStep} />
                <PipelineStep label="Drafting Messages" step={5} current={pipelineStep} />
              </div>
            </CardContent>
          </Card>

          {/* AI Summary Card */}
          <Card className="border-secondary/20 bg-secondary/5 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                <Bot className="h-4 w-4" /> AI Exception Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-700 font-medium italic border-l-2 border-secondary pl-4">
                "Intake identified 2 discrepancies for SR-2025-001. Address Proof has low confidence (62%) and requires manual oversight. Income statement is missing, though optional for this segment."
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-[10px] font-black uppercase">Edit</Button>
                <Button variant="outline" size="sm" className="flex-1 text-[10px] font-black uppercase">Accept</Button>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Action */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-amber-700">AI Recommended Next Step</h4>
            <p className="text-sm font-bold text-amber-900 leading-tight">
              Manually verify utility_bill.jpg address and request updated ID if not matching profile.
            </p>
            <div className="flex gap-2">
              <Button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs">Execute Action</Button>
              <Button variant="outline" className="flex-1 border-amber-300 text-amber-700 font-bold text-xs">Dismiss</Button>
            </div>
          </div>

          {/* Communication Thread */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-primary">Follow-up Communication</h3>
            <Card className="border-slate-200 shadow-sm overflow-hidden">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Drafted Message (Email)</span>
                  <RotateCcw className="h-3 w-3 text-slate-400 cursor-pointer" />
                </div>
                <Textarea 
                  className="min-h-[120px] text-sm font-medium border-slate-200 bg-slate-50/50"
                  defaultValue="Dear Priya, We are processing your KYC Refresh. We noticed the address proof provided is slightly blurred. Could you please provide a clearer scan or alternate utility bill?"
                />
                <Button className="w-full bg-primary hover:bg-primary/90 font-bold">
                  <Send className="mr-2 h-4 w-4" /> Send Follow-up
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, value, icon: Icon, valueColor = "text-slate-900", alert }: any) {
  return (
    <Card className={`border-slate-200 shadow-sm ${alert ? 'bg-emerald-50/30' : 'bg-white'}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-1">
          <Icon className="h-4 w-4 text-slate-400" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
        </div>
        <p className={`text-sm font-black ${valueColor}`}>{value}</p>
      </CardContent>
    </Card>
  );
}

function ChecklistItem({ label, required, status, details }: any) {
  const statusIcons = {
    valid: <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500 mx-auto" />,
    missing: <AlertTriangle className="h-5 w-5 text-rose-500 mx-auto" />,
  };

  return (
    <tr className="border-b hover:bg-slate-50/50 transition-colors">
      <td className="p-4 font-bold text-slate-700">{label}</td>
      <td className="p-4 text-center">
        {required ? (
          <Badge className="bg-slate-900 text-white text-[9px] font-black uppercase px-2">Req</Badge>
        ) : (
          <span className="text-slate-300">—</span>
        )}
      </td>
      <td className="p-4">{statusIcons[status as keyof typeof statusIcons]}</td>
      <td className="p-4 text-xs font-medium text-slate-500">{details}</td>
    </tr>
  );
}

function PipelineStep({ label, step, current }: any) {
  const isComplete = current > step;
  const isActive = current === step;
  
  return (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black transition-all ${
          isComplete ? 'bg-emerald-500 text-white' : 
          isActive ? 'bg-secondary text-white animate-pulse' : 'bg-slate-100 text-slate-400'
        }`}>
          {isComplete ? <CheckCircle2 className="h-4 w-4" /> : step}
        </div>
        <span className={`text-sm font-bold ${isActive ? 'text-secondary' : isComplete ? 'text-slate-800' : 'text-slate-400'}`}>
          {label}
        </span>
      </div>
      {isComplete && <span className="text-[10px] font-black text-emerald-500 tracking-widest uppercase">1.2s</span>}
    </div>
  );
}