'use server';
/**
 * @fileOverview A Genkit flow that detects discrepancies in customer documents
 * and generates a concise natural language summary of all exceptions,
 * along with a recommended next step.
 *
 * - generateExceptionSummary - A function that handles the exception summary generation process.
 * - GenerateExceptionSummaryInput - The input type for the generateExceptionSummary function.
 * - GenerateExceptionSummaryOutput - The return type for the generateExceptionSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DocumentStatusSchema = z.enum([
  'VALID',
  'EXPIRED',
  'MISSING',
  'INCOMPLETE',
  'LOW_CONFIDENCE',
  'DUPLICATE',
  'NOT_REQUIRED',
]);

const DocumentSchema = z.object({
  fileName: z.string().optional().describe('Name of the document file.'),
  category: z.string().describe('The category of the document (e.g., "Passport", "Address Proof").'),
  confidence: z.number().min(0).max(100).describe('AI confidence score for document classification/processing (0-100).'),
  expiryDate: z.string().datetime({offset: true}).optional().describe('The expiry date of the document in ISO 8601 format.'),
  docNumber: z.string().optional().describe('The document identification number.'),
  isDuplicate: z.boolean().describe('True if this document is identified as a duplicate.'),
  status: DocumentStatusSchema.describe('The current processing status of the document.'),
});

const CustomerProfileSchema = z.object({
  fullName: z.string().describe('Full name of the customer.'),
  customerId: z.string().describe('Unique identifier for the customer.'),
  segment: z.string().describe('Customer segment (e.g., "Retail", "HNI").'),
  idType: z.string().describe('Type of identification document (e.g., "Passport", "Driving License").'),
  maskedIdNumber: z.string().describe('Masked identification number of the customer.'),
});

const RequestDetailSchema = z.object({
  srNumber: z.string().describe('Service Request number.'),
  requestType: z.string().describe('Type of service request (e.g., "Onboarding", "KYC Refresh").'),
  channel: z.string().describe('Channel through which the request was received (e.g., "Portal", "Email").'),
  priority: z.string().describe('Priority of the request (e.g., "HIGH", "NORMAL").'),
});

const GenerateExceptionSummaryInputSchema = z.object({
  customer: CustomerProfileSchema.describe('Customer details associated with the request.'),
  request: RequestDetailSchema.describe('Service request details.'),
  documents: z.array(DocumentSchema).describe('List of processed documents associated with the request.'),
  currentDate: z.string().datetime({offset: true}).describe('The current date in ISO 8601 format for comparison with expiry dates.'),
});
export type GenerateExceptionSummaryInput = z.infer<typeof GenerateExceptionSummaryInputSchema>;

const GenerateExceptionSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise natural language summary of all detected exceptions and discrepancies.'),
  confidenceScore: z.number().min(0).max(100).describe('AI confidence score for the generated summary (0-100).'),
  exceptionsFound: z.boolean().describe('True if any exceptions or discrepancies were found.'),
  recommendedAction: z.string().describe('AI-recommended next action to resolve the exceptions.'),
});
export type GenerateExceptionSummaryOutput = z.infer<typeof GenerateExceptionSummaryOutputSchema>;

export async function generateExceptionSummary(input: GenerateExceptionSummaryInput): Promise<GenerateExceptionSummaryOutput> {
  return generateExceptionSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateExceptionSummaryPrompt',
  input: {schema: GenerateExceptionSummaryInputSchema},
  output: {schema: GenerateExceptionSummaryOutputSchema},
  prompt: `You are an expert financial services operations analyst specializing in document intake and exception resolution.
Your task is to analyze customer and document data to identify discrepancies, generate a concise natural language summary of all exceptions, and recommend the next steps.

Here is the data:
Current Date: {{{currentDate}}}

Customer Details:
  - Name: {{{customer.fullName}}}
  - Customer ID: {{{customer.customerId}}}
  - Segment: {{{customer.segment}}}
  - ID Type: {{{customer.idType}}}
  - Masked ID: {{{customer.maskedIdNumber}}}

Service Request Details:
  - SR Number: {{{request.srNumber}}}
  - Request Type: {{{request.requestType}}}
  - Channel: {{{request.channel}}}
  - Priority: {{{request.priority}}}

Documents Submitted:
{{#if documents}}
{{#each documents}}
  - Category: {{{this.category}}}
    {{#if this.fileName}}
    File Name: {{{this.fileName}}}
    {{/if}}
    {{#if this.docNumber}}
    Document Number: {{{this.docNumber}}}
    {{/if}}
    {{#if this.expiryDate}}
    Expiry Date: {{{this.expiryDate}}}
    {{/if}}
    Confidence: {{{this.confidence}}}%
    Status: {{{this.status}}}
    {{#if this.isDuplicate}}
    (Identified as DUPLICATE)
    {{/if}}
{{/each}}
{{else}}
  No documents submitted.
{{/if}}

Based on the information above, perform the following:
1.  Identify any missing required documents.
2.  Identify any documents that are EXPIRED based on their 'expiryDate' compared to the 'Current Date'.
3.  Identify any documents with 'status' indicating 'LOW_CONFIDENCE' or 'INCOMPLETE'.
4.  Identify any documents marked as 'DUPLICATE'.
5.  Generate a comprehensive summary of all identified exceptions and discrepancies in a clear, professional, and natural language format.
6.  Determine if any exceptions were found and set 'exceptionsFound' accordingly.
7.  Provide a single, actionable 'recommendedAction' for the operations analyst to take next. If no exceptions are found, the recommended action should be "Proceed with request processing."

Example 'summary' format:
"The following exceptions were identified for SR-2025-001:
- Missing: KYC Form is required but not submitted.
- Expired: Passport (Doc #12345) expired on 2023-01-15.
- Low Confidence: Address Proof (utility_bill.pdf) has a low AI confidence score of 60% and requires manual review.
- Duplicate: Driving License (driver_license.pdf) is a duplicate of an existing record."

Example 'recommendedAction' format:
"Request missing KYC Form and updated Passport from customer. Manually review Address Proof for accuracy."
`
});

const generateExceptionSummaryFlow = ai.defineFlow(
  {
    name: 'generateExceptionSummaryFlow',
    inputSchema: GenerateExceptionSummaryInputSchema,
    outputSchema: GenerateExceptionSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);