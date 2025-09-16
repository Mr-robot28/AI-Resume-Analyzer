
import React from 'react';
import { AnalysisResult } from '../types';
import { CheckCircleIcon, WarningIcon, LightningBoltIcon } from './IconComponents';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

const ScoreCircle: React.FC<{ score: number, label: string }> = ({ score, label }) => {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;
  let strokeColor = 'stroke-red-500';
  if (score >= 85) strokeColor = 'stroke-green-500';
  else if (score >= 60) strokeColor = 'stroke-yellow-500';

  return (
    <div className="relative flex flex-col items-center justify-center w-32 h-32">
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
        <circle
          className={`${strokeColor} transition-all duration-1000 ease-in-out`}
          strokeWidth="10"
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="45"
          cx="50"
          cy="50"
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-primary">{score}</span>
        <span className="text-xs text-gray-500">{label}</span>
      </div>
    </div>
  );
};

const FeedbackSection: React.FC<{ title: string; items: string[]; icon: React.ReactNode; }> = ({ title, items, icon }) => (
  <div className="bg-gray-50 p-4 rounded-lg animate-slide-in-up">
    <h3 className="flex items-center text-lg font-semibold text-primary mb-3">
      {icon}
      <span className="ml-2">{title}</span>
    </h3>
    <ul className="list-disc list-inside space-y-2 text-gray-700">
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
  </div>
);

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-primary">Analysis Results</h2>
      
      <div className="flex flex-col sm:flex-row justify-around items-center bg-light p-4 rounded-xl">
        <ScoreCircle score={result.overallScore} label="Overall Score" />
        <ScoreCircle score={result.atsCompatibility} label="ATS Score" />
      </div>

      <div className="space-y-4">
        <FeedbackSection title="Strengths" items={result.strengths} icon={<CheckCircleIcon />} />
        <FeedbackSection title="Areas for Improvement" items={result.improvements} icon={<WarningIcon />} />
        <FeedbackSection title="Quick Actions" items={result.quickActions} icon={<LightningBoltIcon />} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-primary mb-2">Missing Elements</h3>
          {result.missingElements.length > 0 ? (
            <ul className="list-disc list-inside text-gray-700">
              {result.missingElements.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          ) : <p className="text-gray-500">None found. Great job!</p>}
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-primary mb-2">Keyword Suggestions</h3>
          <div className="flex flex-wrap gap-2">
            {result.keywordSuggestions.map((keyword, i) => (
              <span key={i} className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{keyword}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;
