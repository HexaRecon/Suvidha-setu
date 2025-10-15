// Mock AI flows for static export compatibility

export type AnomalyReportInput = {
  timeframe: string;
  district?: string;
};

export type AnomalyReportOutput = {
  reportSummary: string;
  flaggedTransactions: Array<{
    transactionId: string;
    riskScore: number;
    reason: string;
  }>;
};

export type ExplainableAIFraudInsightsInput = {
  caseDetails: string;
};

export type ExplainableAIFraudInsightsOutput = {
  reasoning: string;
};

export type FraudDetectionInput = {
  applicationData: string;
  transactionPatterns: string;
};

export type FraudDetectionOutput = {
  riskScore: number;
  fraudAlert: string;
};

export type GrievanceSentimentInput = {
  grievanceText: string;
};

export type GrievanceSentimentOutput = {
  sentimentScore: number;
  sentimentLabel: string;
  escalationPriority: string;
};

// Mock implementations for demo purposes
export async function generateAnomalyReport(input: AnomalyReportInput): Promise<AnomalyReportOutput> {
  return {
    reportSummary: `Mock anomaly report for ${input.timeframe}${input.district ? ` in ${input.district}` : ' globally'}`,
    flaggedTransactions: [
      {
        transactionId: 'TXN001',
        riskScore: 0.85,
        reason: 'Unusual transaction pattern detected'
      }
    ]
  };
}

export async function explainableAIFraudInsights(input: ExplainableAIFraudInsightsInput): Promise<ExplainableAIFraudInsightsOutput> {
  return {
    reasoning: `Mock AI analysis of case: ${input.caseDetails.substring(0, 50)}...`
  };
}

export async function detectFraud(input: FraudDetectionInput): Promise<FraudDetectionOutput> {
  return {
    riskScore: 0.75,
    fraudAlert: 'Mock fraud detection alert based on provided data'
  };
}

export async function analyzeGrievanceSentiment(input: GrievanceSentimentInput): Promise<GrievanceSentimentOutput> {
  return {
    sentimentScore: -0.3,
    sentimentLabel: 'Negative',
    escalationPriority: 'Medium'
  };
}