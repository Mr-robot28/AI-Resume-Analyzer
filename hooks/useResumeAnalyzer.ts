
import { useState, useEffect, useCallback } from 'react';
import { AnalysisResult } from '../types';
import { analyzeResume as analyzeResumeWithApi } from '../services/geminiService';

const loadingMessages = [
  "Processing your resume...",
  "Analyzing content structure...",
  "Checking ATS compatibility...",
  "Identifying keywords and skills...",
  "Generating personalized feedback...",
  "Almost ready!"
];

export const useResumeAnalyzer = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      let messageIndex = 0;
      setLoadingMessage(loadingMessages[messageIndex]);
      interval = setInterval(() => {
        messageIndex = (messageIndex + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[messageIndex]);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const analyzeResume = useCallback(async (resumeText: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeResumeWithApi(resumeText);
      setAnalysisResult(result);
    } catch (err: unknown) {
        if (err instanceof Error) {
            setError(`An error occurred during analysis: ${err.message}`);
        } else {
            setError("An unknown error occurred. Please try again.");
        }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, loadingMessage, error, analysisResult, analyzeResume };
};
