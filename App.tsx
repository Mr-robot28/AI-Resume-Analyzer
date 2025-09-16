
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ResumeInput from './components/ResumeInput';
import AnalysisResults from './components/AnalysisResults';
import Loader from './components/Loader';
import { useResumeAnalyzer } from './hooks/useResumeAnalyzer';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const {
    isLoading,
    loadingMessage,
    error,
    analysisResult,
    analyzeResume,
  } = useResumeAnalyzer();

  const handleAnalyze = async (resumeText: string) => {
    await analyzeResume(resumeText);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-light">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 rounded-xl shadow-lg animate-fade-in">
            <ResumeInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg sticky top-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {isLoading ? (
              <Loader message={loadingMessage} />
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <h3 className="text-xl font-bold text-red-600 mb-2">Analysis Failed</h3>
                <p className="text-gray-600 bg-red-100 p-4 rounded-lg">{error}</p>
              </div>
            ) : analysisResult ? (
              <AnalysisResults result={analysisResult} />
            ) : (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center text-gray-500">
                <h3 className="text-2xl font-bold text-primary mb-2">Ready for Analysis</h3>
                <p>Paste or upload your resume to get instant, AI-powered feedback.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
