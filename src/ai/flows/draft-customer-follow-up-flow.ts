'use server';
/**
 * @fileOverview A Genkit flow for drafting personalized customer follow-up messages based on identified exceptions.
 *
 * - draftCustomerFollowUp - A function that handles drafting the customer follow-up message.
 * - DraftCustomerFollowUpInput - The input type for the draftCustomerFollowUp function.
 * - DraftCustomerFollowUpOutput - The return type for the draftCustomerFollowUp function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DraftCustomerFollowUpInputSchema = z.object({
  customerName: z.string().describe('The full name of the customer.'),
  customerEmail: z.string().optional().describe('The email address of the customer.'),
  customerPhone: z.string().optional().describe('The phone number of the customer.'),
  srNumber: z.string().describe('The Service Request Number.'),
  requestType: z.string().describe('The type of service request (e.g., Onboarding, Account Update).'),
  exceptions: z.array(
    z.object({
      type: z.string().describe('The type of exception (e.g., Missing Doc, Expired Doc, Incomplete).'),
      details: z.string().describe('Specific details about the exception.'),
      requiredDocument: z.string().optional().describe('The name of the document or information required.'),
      dueDate: z.string().optional().describe('The deadline for submitting the required item (e.g., "YYYY-MM-DD").'),
    })
  ).describe('A list of exceptions identified for the service request.'),
  channel: z.enum(['EMAIL', 'SMS']).describe('The communication channel for the message (EMAIL or SMS).'),
});
export type DraftCustomerFollowUpInput = z.infer<typeof DraftCustomerFollowUpInputSchema>;

const DraftCustomerFollowUpOutputSchema = z.object({
  channel: z.enum(['EMAIL', 'SMS']).describe('The communication channel the message was drafted for.'),
  subject: z.string().optional().describe('The subject line of the message, required for EMAIL channel.'),
  body: z.string().describe('The drafted message body.'),
});
export type DraftCustomerFollowUpOutput = z.infer<typeof DraftCustomerFollowUpOutputSchema>;

export async function draftCustomerFollowUp(input: DraftCustomerFollowUpInput): Promise<DraftCustomerFollowUpOutput> {
  return draftCustomerFollowUpFlow(input);
}

const prompt = ai.definePrompt({
  name: 'draftCustomerFollowUpPrompt',
  input: { schema: DraftCustomerFollowUpInputSchema },
  output: { schema: DraftCustomerFollowUpOutputSchema },
  prompt: `You are an AI assistant for a financial services operations analyst at 'DocIntake AI'. Your task is to draft a personalized follow-up message to a customer regarding their service request and any identified exceptions.

Draft the message as if it's coming from an operations analyst. Be professional, clear, and concise. Ensure the message clearly states the Service Request Number, lists the specific issues (exceptions), and clearly asks for the required documentation or information, including any deadlines.

Customer Name: {{{customerName}}}
Service Request Number: {{{srNumber}}}
Request Type: {{{requestType}}}
Communication Channel: {{{channel}}}

Exceptions:
{{#each exceptions}}
- Type: {{{type}}}
  Details: {{{details}}}
  {{#if requiredDocument}}Required Document: {{{requiredDocument}}}
  {{/if}}{{#if dueDate}}Due Date: {{{dueDate}}}
  {{/if}}
{{/each}}

Based on the Communication Channel '{{{channel}}}', draft the appropriate message. 

If the channel is 'EMAIL', ensure to include a polite and informative subject line and a formal greeting and closing. 
If the channel is 'SMS', keep the message short, direct, and to the point, avoiding formal greetings and closings unless absolutely necessary for clarity, and omit the subject line.

Drafted Message:`,
});

const draftCustomerFollowUpFlow = ai.defineFlow(
  {
    name: 'draftCustomerFollowUpFlow',
    inputSchema: DraftCustomerFollowUpInputSchema,
    outputSchema: DraftCustomerFollowUpOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
