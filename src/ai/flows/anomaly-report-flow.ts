

/**
 * @fileOverview Generates anomaly and fraud reports based on AI analysis for auditors.
 *
 * - generateAnomalyReport - A function that generates the anomaly report.
 * - AnomalyReportInput - The input type for the generateAnomalyReport function.
 * - AnomalyReportOutput - The return type for the generateAnomalyReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyReportInputSchema = z.object({
  timeframe: z.string().describe('The timeframe for the anomaly report (e.g., last week, last month).'),
  district: z.string().optional().describe('The specific district to generate the report for. If omitted, generates a global report.'),
});

export type AnomalyReportInput = z.infer<typeof AnomalyReportInputSchema>;

const AnomalyReportOutputSchema = z.object({
  reportSummary: z.string().describe('A summary of the anomaly and fraud report, including key findings and recommendations.'),
  flaggedTransactions: z.array(
    z.object({
      transactionId: z.string().describe('The ID of the flagged transaction.'),
      riskScore: z.number().describe('The AI-assigned risk score for the transaction.'),
      reason: z.string().describe('The reason why the transaction was flagged as anomalous.'),
    })
  ).describe('A list of transactions flagged as anomalous, with their risk scores and reasons.'),
});

export type AnomalyReportOutput = z.infer<typeof AnomalyReportOutputSchema>;

export async function generateAnomalyReport(input: AnomalyReportInput): Promise<AnomalyReportOutput> {
  return anomalyReportFlow(input);
}

const anomalyReportPrompt = ai.definePrompt({
  name: 'anomalyReportPrompt',
  input: {schema: AnomalyReportInputSchema},
  output: {schema: AnomalyReportOutputSchema},
  prompt: `You are an AI-powered auditing assistant tasked with generating anomaly and fraud reports for the Suvidha Setu DBT platform.

  Your goal is to analyze transaction data and identify potentially fraudulent or anomalous activities based on the specified timeframe and district.

  Timeframe: {{{timeframe}}}
  District: {{#if district}}{{{district}}}{{else}}Global{{/if}}

  Provide a detailed report summary and a list of flagged transactions with their risk scores and reasons for flagging.

  Ensure the report is clear, concise, and actionable for human auditors.

  Output the report in the following JSON format:
  {
    "reportSummary": "...",
    "flaggedTransactions": [
      {
        "transactionId": "...",
        "riskScore": 0.0,
        "reason": "..."
      }
    ]
  }`,
});

const anomalyReportFlow = ai.defineFlow(
  {
    name: 'anomalyReportFlow',
    inputSchema: AnomalyReportInputSchema,
    outputSchema: AnomalyReportOutputSchema,
  },
  async input => {
    const {output} = await anomalyReportPrompt(input);
    return output!;
  }
);
