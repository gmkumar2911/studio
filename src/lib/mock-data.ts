import { User, Customer, ServiceRequest, Document, ExceptionTask, Communication, AgentMetric } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Analyst', email: 'alex@docintake.ai', role: 'ANALYST', avatar: 'https://picsum.photos/seed/u1/100/100' },
  { id: 'u2', name: 'Leila Lead', email: 'leila@docintake.ai', role: 'TEAM_LEAD', avatar: 'https://picsum.photos/seed/u2/100/100' },
  { id: 'u3', name: 'Adam Admin', email: 'adam@docintake.ai', role: 'ADMIN', avatar: 'https://picsum.photos/seed/u3/100/100' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', fullName: 'Priya Sharma', email: 'priya.s@example.com', phone: '+91 98765 43210', segment: 'Retail', idType: 'Passport', maskedIdNumber: 'L83*****21' },
  { id: 'c2', fullName: 'Rajesh Kumar', email: 'rajesh.k@example.com', phone: '+91 98765 11111', segment: 'HNI', idType: 'Driving License', maskedIdNumber: 'DL-*****88' },
  { id: 'c3', fullName: 'Anita Patel', email: 'anita.p@example.com', phone: '+91 98765 22222', segment: 'Corporate', idType: 'PAN Card', maskedIdNumber: 'ABCDE****F' },
  { id: 'c4', fullName: 'Suresh Iyer', email: 'suresh.i@example.com', phone: '+91 98765 33333', segment: 'SME', idType: 'Passport', maskedIdNumber: 'K92*****11' },
  { id: 'c5', fullName: 'Meena Reddy', email: 'meena.r@example.com', phone: '+91 98765 44444', segment: 'Retail', idType: 'Passport', maskedIdNumber: 'M11*****55' },
];

export const MOCK_REQUESTS: ServiceRequest[] = [
  {
    id: 'sr1',
    srNumber: 'SR-2025-001',
    customerId: 'c1',
    type: 'KYC Refresh',
    status: 'IN_REVIEW',
    priority: 'HIGH',
    channel: 'Portal',
    receivedDate: '2025-05-10T10:00:00Z',
    slaDue: '2025-05-11T10:00:00Z',
    ownerId: 'u1',
    ownerName: 'Alex Analyst',
    exceptionCount: 2,
  },
  {
    id: 'sr2',
    srNumber: 'SR-2025-002',
    customerId: 'c2',
    type: 'Onboarding',
    status: 'PENDING_CUSTOMER',
    priority: 'CRITICAL',
    channel: 'Email',
    receivedDate: '2025-05-09T14:30:00Z',
    slaDue: '2025-05-10T14:30:00Z',
    ownerId: 'u1',
    ownerName: 'Alex Analyst',
    exceptionCount: 1,
  },
  {
    id: 'sr3',
    srNumber: 'SR-2025-003',
    customerId: 'c3',
    type: 'Claims',
    status: 'RESOLVED',
    priority: 'NORMAL',
    channel: 'Branch',
    receivedDate: '2025-05-08T09:15:00Z',
    slaDue: '2025-05-11T09:15:00Z',
    ownerId: 'u2',
    ownerName: 'Leila Lead',
    exceptionCount: 0,
  },
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'd1',
    requestId: 'sr1',
    fileName: 'passport_front.pdf',
    category: 'Passport',
    confidence: 98,
    expiryDate: '2026-12-31',
    docNumber: 'L83123421',
    status: 'VALID',
    isDuplicate: false,
    uploadedAt: '2025-05-10T10:05:00Z',
  },
  {
    id: 'd2',
    requestId: 'sr1',
    fileName: 'utility_bill.jpg',
    category: 'Utility Bill',
    confidence: 62,
    docNumber: 'UB-123',
    status: 'LOW_CONFIDENCE',
    isDuplicate: false,
    uploadedAt: '2025-05-10T10:06:00Z',
  },
  {
    id: 'd3',
    requestId: 'sr2',
    fileName: 'old_dl.pdf',
    category: 'Driving License',
    confidence: 95,
    expiryDate: '2024-01-01',
    docNumber: 'DL-999',
    status: 'EXPIRED',
    isDuplicate: false,
    uploadedAt: '2025-05-09T14:40:00Z',
  },
];

export const MOCK_EXCEPTIONS: ExceptionTask[] = [
  {
    id: 'ex1',
    requestId: 'sr1',
    type: 'Low Confidence Data',
    priority: 'HIGH',
    dueDate: '2025-05-11T10:00:00Z',
    status: 'IN_PROGRESS',
    details: 'AI confidence score for utility_bill.jpg is low (62%). Requires manual verification of address.',
    assignedTo: 'Alex Analyst',
  },
  {
    id: 'ex2',
    requestId: 'sr2',
    type: 'Expired Document',
    priority: 'CRITICAL',
    dueDate: '2025-05-10T14:30:00Z',
    status: 'OPEN',
    details: 'The submitted Driving License (old_dl.pdf) expired on 2024-01-01.',
    assignedTo: 'Alex Analyst',
  },
];

export const MOCK_COMMUNICATIONS: Communication[] = [
  {
    id: 'com1',
    requestId: 'sr2',
    direction: 'OUTBOUND',
    channel: 'EMAIL',
    sender: 'Alex Analyst',
    timestamp: '2025-05-09T15:00:00Z',
    subject: 'Action Required: Expired Document for SR-2025-002',
    body: 'Dear Rajesh, We noticed your Driving License has expired. Please provide a valid ID document to proceed.',
  },
  {
    id: 'com2',
    requestId: 'sr2',
    direction: 'INBOUND',
    channel: 'EMAIL',
    sender: 'Rajesh Kumar',
    timestamp: '2025-05-09T16:20:00Z',
    body: 'Hi Alex, I will upload my passport instead by tomorrow. Thanks.',
  },
];

export const MOCK_AGENT_METRICS: AgentMetric[] = [
  { id: 'a1', name: 'Classifier Agent', status: 'UP', avgLatency: '1.2s', runsToday: 450, successRate: '99.5%' },
  { id: 'a2', name: 'Extractor Agent', status: 'UP', avgLatency: '2.4s', runsToday: 380, successRate: '98.2%' },
  { id: 'a3', name: 'Validation Agent', status: 'UP', avgLatency: '0.8s', runsToday: 420, successRate: '99.9%' },
  { id: 'a4', name: 'Drafting Agent', status: 'UP', avgLatency: '1.5s', runsToday: 125, successRate: '97.5%' },
];