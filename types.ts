
export interface AnalysisResult {
  overallScore: number;
  strengths: string[];
  improvements: string[];
  quickActions: string[];
  atsCompatibility: number;
  missingElements: string[];
  keywordSuggestions: string[];
}
