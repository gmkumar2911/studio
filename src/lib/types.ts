export type UserRole = 'ADMIN' | 'TEAM_LEAD' | 'ANALYST' | 'READ_ONLY';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type RequestStatus = 'DRAFT' | 'IN_REVIEW' | 'PENDING_CUSTOMER' | 'RESOLVED' | 'CLOSED' | 'ESCALATED';
export type Priority = 'LOW' | 'NORMAL' | 'HIGH' | 'CRITICAL';
export type Channel = 'Portal' | 'Email' | 'Branch' | 'Phone' | 'API';

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  segment: string;
  idType: string;
  maskedIdNumber: string;
}

export interface ServiceRequest {
  id: string;
  srNumber: string;
  customerId: string;
  customer?: Customer;
  type: 'Onboarding' | 'Account Update' | 'Claims' | 'KYC Refresh' | 'Renewal' | 'Policy Servicing';
  status: RequestStatus;
  priority: Priority;
  channel: Channel;
  receivedDate: string;
  slaDue: string;
  ownerId: string;
  ownerName: string;
  notes?: string;
  exceptionCount: number;
}

export interface Document {
  id: string;
  requestId: string;
  fileName: string;
  category: string;
  confidence: number;
  expiryDate?: string;
  docNumber?: string;
  status: 'VALID' | 'EXPIRED' | 'MISSING' | 'INCOMPLETE' | 'LOW_CONFIDENCE' | 'DUPLICATE' | 'NOT_REQUIRED';
  isDuplicate: boolean;
  uploadedAt: string;
}

export interface ExceptionTask {
  id: string;
  requestId: string;
  type: string;
  priority: Priority;
  dueDate: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'WAIVED';
  details: string;
  assignedTo: string;
}

export interface Communication {
  id: string;
  requestId: string;
  direction: 'INBOUND' | 'OUTBOUND';
  channel: 'EMAIL' | 'SMS';
  sender: string;
  timestamp: string;
  subject?: string;
  body: string;
}

export interface AgentMetric {
  id: string;
  name: string;
  status: 'UP' | 'DOWN';
  avgLatency: string;
  runsToday: number;
  successRate: string;
}