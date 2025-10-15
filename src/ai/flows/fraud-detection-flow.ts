

/**
 * @fileOverview This file defines a Genkit flow for fraud detection and alerting.
 *
 * It includes:
 * - `detectFraud`: A function to detect fraud in application data and provide risk scores.
 * - `FraudDetectionInput`: The input type for the `detectFraud` function.
 * - `FraudDetectionOutput`: The output type for the `detectFraud` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FraudDetectionInputSchema = z.object({
  applicationData: z
    .string()
    .describe('The application data to analyze for fraud detection.'),
  transactionPatterns: z
    .string()
    .describe('The transaction patterns associated with the application.'),
});
export type FraudDetectionInput = z.infer<typeof FraudDetectionInputSchema>;

const FraudDetectionOutputSchema = z.object({
  riskScore: z
    .number()
    .describe('The risk score indicating the likelihood of fraud.'),
  fraudAlert: z
    .string()
    .describe('A description of potential fraud indicators.'),
});
export type FraudDetectionOutput = z.infer<typeof FraudDetectionOutputSchema>;

export async function detectFraud(input: FraudDetectionInput): Promise<FraudDetectionOutput> {
  return detectFraudFlow(input);
}

const fraudDetectionPrompt = ai.definePrompt({
  name: 'fraudDetectionPrompt',
  input: {schema: FraudDetectionInputSchema},
  output: {schema: FraudDetectionOutputSchema},
  prompt: `You are an AI expert in fraud detection. Analyze the application data and transaction patterns to identify potential fraud and provide a risk score and fraud alert.

Application Data: {{{applicationData}}}
Transaction Patterns: {{{transactionPatterns}}}

Based on your analysis, provide a risk score (0-100) and a detailed fraud alert describing potential fraud indicators.
`,
});

const detectFraudFlow = ai.defineFlow(
  {
    name: 'detectFraudFlow',
    inputSchema: FraudDetectionInputSchema,
    outputSchema: FraudDetectionOutputSchema,
  },
  async input => {
    const {output} = await fraudDetectionPrompt(input);
    return output!;
  }
);
