"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MOCK_COMMUNICATIONS, MOCK_REQUESTS, MOCK_CUSTOMERS } from '@/lib/mock-data';
import { Mail, MessageSquare, Search, Send, Clock, User as UserIcon, ShieldCheck, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

export default function CommunicationsPage() {
  const [selectedRequestId, setSelectedRequestId] = useState('sr2');
  const selectedRequest = MOCK_REQUESTS.find(r => r.id === selectedRequestId);
  const selectedCustomer = MOCK_CUSTOMERS.find(c => c.id === selectedRequest?.customerId);
  const thread = MOCK_COMMUNICATIONS.filter(c => c.requestId === selectedRequestId);

  return (
    <div className="h-[calc(100vh-10rem)] animate-in fade-in duration-500 overflow-hidden flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-primary tracking-tight">Customer Communications</h1>
        <p className="text-slate-500 font-medium">Centralized interaction thread for all intake requests</p>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        {/* Left Sidebar: Requests List */}
        <Card className="col-span-4 border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b bg-slate-50/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input placeholder="Filter by SR or Name..." className="pl-10 h-10 border-slate-200" />
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            {MOCK_REQUESTS.map((req) => {
              const customer = MOCK_CUSTOMERS.find(c => c.id === req.customerId);
              const active = req.id === selectedRequestId;
              return (
                <div 
                  key={req.id} 
                  onClick={() => setSelectedRequestId(req.id)}
                  className={`p-4 border-b cursor-pointer transition-all hover:bg-slate-50 ${active ? 'bg-blue-50/50 border-l-4 border-l-secondary' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-black text-primary font-mono">{req.srNumber}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">2h ago</span>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{customer?.fullName}</h4>
                  <p className="text-xs text-slate-500 font-medium truncate mt-1">Re: {req.type} Documentation Needed</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Right Panel: Chat Interface */}
        <Card className="col-span-8 border-slate-200 shadow-sm flex flex-col overflow-hidden bg-white">
          {/* Thread Header */}
          <div className="p-4 border-b flex items-center justify-between bg-slate-50/30">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 shadow-sm">
                <AvatarFallback className="bg-primary text-white font-bold">{selectedCustomer?.fullName[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-black text-slate-800 leading-tight">{selectedCustomer?.fullName}</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedRequest?.srNumber} • {selectedRequest?.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-secondary text-secondary font-black text-[9px] uppercase tracking-widest">
                <ShieldCheck className="mr-1 h-3 w-3" /> Encrypted Channel
              </Badge>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-auto p-6 space-y-6 bg-slate-50/20">
            {thread.map((msg) => (
              <div key={msg.id} className={`flex ${msg.direction === 'OUTBOUND' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                  msg.direction === 'OUTBOUND' 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-white border text-slate-700 rounded-tl-none'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {msg.channel === 'EMAIL' ? <Mail className={`h-3 w-3 ${msg.direction === 'OUTBOUND' ? 'text-blue-200' : 'text-blue-500'}`} /> : <MessageSquare className={`h-3 w-3 ${msg.direction === 'OUTBOUND' ? 'text-emerald-200' : 'text-emerald-500'}`} />}
                    <span className={`text-[10px] font-black uppercase tracking-widest ${msg.direction === 'OUTBOUND' ? 'text-white/60' : 'text-slate-400'}`}>
                      {msg.sender} • 16:20
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{msg.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Compose Area */}
          <div className="p-6 border-t space-y-4">
            <div className="flex items-center gap-4 mb-2">
              <div className="flex p-1 rounded-lg bg-slate-100 gap-1">
                <Button size="sm" variant="ghost" className="h-8 text-[10px] font-black uppercase tracking-widest bg-white shadow-sm">Email</Button>
                <Button size="sm" variant="ghost" className="h-8 text-[10px] font-black uppercase tracking-widest">SMS</Button>
              </div>
              <Badge variant="outline" className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Use Template: Missing ID</Badge>
            </div>
            <div className="flex gap-4">
              <Textarea 
                placeholder="Compose message to customer..." 
                className="min-h-[100px] border-slate-200 focus:ring-secondary resize-none bg-slate-50/30"
              />
              <div className="flex flex-col gap-2">
                <Button className="flex-1 bg-secondary hover:bg-secondary/90 font-bold px-6">
                  <Send className="mr-2 h-4 w-4" /> Send
                </Button>
                <Button variant="outline" className="border-slate-200">
                  <Clock className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}