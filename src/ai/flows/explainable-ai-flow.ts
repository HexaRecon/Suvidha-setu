
/**
 * @fileOverview AI reasoning behind flagged cases flow.
 *
 * - explainableAIFraudInsights - A function that returns AI reasoning behind flagged cases.
 * - ExplainableAIFraudInsightsInput - The input type for the explainableAIFraudInsights function.
 * - ExplainableAIFraudInsightsOutput - The return type for the explainableAIFraudInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainableAIFraudInsightsInputSchema = z.object({
  caseDetails: z
    .string()
    .describe('Details of the flagged case, including application data and transaction history.'),
});
export type ExplainableAIFraudInsightsInput = z.infer<
  typeof ExplainableAIFraudInsightsInputSchema
>;

const ExplainableAIFraudInsightsOutputSchema = z.object({
  reasoning: z
    .string()
    .describe(
      'AI reasoning behind the flagged case, including the factors contributing to the risk score.'
    ),
});
export type ExplainableAIFraudInsightsOutput = z.infer<
  typeof ExplainableAIFraudInsightsOutputSchema
>;

export async function explainableAIFraudInsights(
  input: ExplainableAIFraudInsightsInput
): Promise<ExplainableAIFraudInsightsOutput> {
  return explainableAIFraudInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainableAIFraudInsightsPrompt',
  input: {schema: ExplainableAIFraudInsightsInputSchema},
  output: {schema: ExplainableAIFraudInsightsOutputSchema},
  prompt: `You are an AI fraud detection expert.

You are provided with the details of a flagged case.

Your task is to provide the reasoning behind why the case was flagged as potentially fraudulent, including the factors that contributed to the risk score.

Case Details: {{{caseDetails}}}

Reasoning:`,
});

const explainableAIFraudInsightsFlow = ai.defineFlow(
  {
    name: 'explainableAIFraudInsightsFlow',
    inputSchema: ExplainableAIFraudInsightsInputSchema,
    outputSchema: ExplainableAIFraudInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
