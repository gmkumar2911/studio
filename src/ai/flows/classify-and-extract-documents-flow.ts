'use server';
/**
 * @fileOverview A Genkit flow for classifying customer documents and extracting key data points.
 *
 * - classifyAndExtractDocuments - A function that handles the document classification and data extraction process.
 * - ClassifyAndExtractDocumentsInput - The input type for the classifyAndExtractDocuments function.
 * - ClassifyAndExtractDocumentsOutput - The return type for the classifyAndExtractDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyAndExtractDocumentsInputSchema = z.object({
  documentDataUri: z
    .string()
    .describe(
      "A document file (PDF, JPG, PNG) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  documentName: z.string().describe('The original filename of the document.'),
  documentTypeHint: z
    .string()
    .optional()
    .describe(
      'An optional hint about the expected document type to guide the AI classification.'
    ),
});
export type ClassifyAndExtractDocumentsInput = z.infer<
  typeof ClassifyAndExtractDocumentsInputSchema
>;

const ExtractedDataSchema = z
  .object({
    policyNumber: z.string().optional().describe('Extracted policy number.'),
    accountNumber: z.string().optional().describe('Extracted account number.'),
    customerName: z.string().optional().describe('Extracted customer name.'),
    documentDate: z
      .string()
      .optional()
      .describe('The date mentioned on the document in YYYY-MM-DD format.'),
    expiryDate: z
      .string()
      .optional()
      .describe('The expiry date of the document in YYYY-MM-DD format.'),
    issueDate: z
      .string()
      .optional()
      .describe('The issue date of the document in YYYY-MM-DD format.'),
    address: z.string().optional().describe('Extracted address.'),
    idNumber: z.string().optional().describe('Extracted identification number.'),
    bankName: z.string().optional().describe('Extracted bank name.'),
    amount: z.string().optional().describe('Extracted monetary amount.'),
    // Add more specific fields as needed
  })
  .describe('Key data points extracted from the document.');

const ClassifyAndExtractDocumentsOutputSchema = z.object({
  category: z
    .enum([
      'Proof of Address',
      'KYC Form',
      'Bank Statement',
      'Policy Document',
      'ID Card',
      'Passport',
      'Utility Bill',
      'Loan Agreement',
      'Income Statement',
      'Application Form',
      'Other',
      'Unknown'
    ])
    .describe('The classified type of the document.'),
  confidence: z
    .number()
    .min(0)
    .max(100)
    .describe('Confidence score for the classification (0-100).'),
  extractedData: ExtractedDataSchema.describe(
    'A JSON object containing key data points extracted from the document.'
  ),
  summary: z.string().optional().describe('A brief summary of the document content.'),
});
export type ClassifyAndExtractDocumentsOutput = z.infer<
  typeof ClassifyAndExtractDocumentsOutputSchema
>;

export async function classifyAndExtractDocuments(
  input: ClassifyAndExtractDocumentsInput
): Promise<ClassifyAndExtractDocumentsOutput> {
  return classifyAndExtractDocumentsFlow(input);
}

const documentClassificationPrompt = ai.definePrompt({
  name: 'documentClassificationPrompt',
  input: {schema: ClassifyAndExtractDocumentsInputSchema},
  output: {schema: ClassifyAndExtractDocumentsOutputSchema},
  prompt: `You are an expert financial document processing AI. Your task is to classify the provided document into one of the following categories and extract key data points from it.

Available document categories: "Proof of Address", "KYC Form", "Bank Statement", "Policy Document", "ID Card", "Passport", "Utility Bill", "Loan Agreement", "Income Statement", "Application Form", "Other", "Unknown".

When extracting dates, always use the YYYY-MM-DD format. If a data point is not found, omit it from the JSON.
Provide a confidence score for your classification between 0 and 100.

Document Name: "{{{documentName}}}"
{{#if documentTypeHint}}
Document Type Hint: "{{{documentTypeHint}}}"
{{/if}}

Please process the following document:
{{media url=documentDataUri}}

Output the classification, confidence, and extracted data as a JSON object strictly following this schema:
{{jsonSchema ClassifyAndExtractDocumentsOutputSchema}}`,
});

const classifyAndExtractDocumentsFlow = ai.defineFlow(
  {
    name: 'classifyAndExtractDocumentsFlow',
    inputSchema: ClassifyAndExtractDocumentsInputSchema,
    outputSchema: ClassifyAndExtractDocumentsOutputSchema,
  },
  async input => {
    const {output} = await documentClassificationPrompt(input);
    return output!;
  }
);
