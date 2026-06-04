import { config } from 'dotenv';
config();

import '@/ai/flows/draft-customer-follow-up-flow.ts';
import '@/ai/flows/classify-and-extract-documents-flow.ts';
import '@/ai/flows/generate-exception-summary-flow.ts';