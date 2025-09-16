
import React, { useState, useCallback } from 'react';

interface ResumeInputProps {
  onAnalyze: (resumeText: string) => void;
  isLoading: boolean;
}

const ResumeInput: React.FC<ResumeInputProps> = ({ onAnalyze, isLoading }) => {
  const [resumeText, setResumeText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string;
          setResumeText(text);
          validateInput(text);
        };
        reader.readAsText(file);
      } else {
        alert("Unsupported file type. Please upload a .txt file or paste your resume text directly. PDF and DOCX parsing is a planned feature.");
      }
    }
     // Reset file input to allow re-uploading the same file
    event.target.value = '';
  };
  
  const validateInput = useCallback((text: string) => {
    const minLength = 100;
    const maxLength = 10000;

    if (text.trim().length === 0) {
      setError(null);
      return false;
    }
    
    if (text.length < minLength) {
      setError(`Resume is too short. Minimum ${minLength} characters required.`);
      return false;
    }
    
    if (text.length > maxLength) {
      setError(`Resume is too long. Maximum ${maxLength} characters allowed.`);
      return false;
    }
    
    setError(null);
    return true;
  }, []);

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = event.target.value;
    setResumeText(newText);
    validateInput(newText);
  };

  const handleSubmit = () => {
    if (validateInput(resumeText) && !isLoading) {
      onAnalyze(resumeText);
    }
  };
  
  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const charCount = resumeText.length;
  const isButtonDisabled = isLoading || !!error || charCount < 100;

  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-2xl font-bold text-primary">Your Resume</h2>
      <p className="text-gray-600">
        Paste your resume below or upload a .txt file.
      </p>
      
      <textarea
        value={resumeText}
        onChange={handleTextChange}
        placeholder="Paste your resume content here..."
        className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent transition duration-200"
        disabled={isLoading}
      />

      <div className="flex justify-between items-center text-sm text-gray-500">
        <div>
          <span>Characters: {charCount} / 10000</span> | <span>Words: {wordCount}</span>
        </div>
        <label htmlFor="file-upload" className="cursor-pointer text-accent hover:underline font-semibold">
          Upload .txt File
        </label>
        <input id="file-upload" type="file" className="hidden" accept=".txt" onChange={handleFileChange} disabled={isLoading}/>
      </div>
      
      {error && <p className="text-red-500 text-sm">{error}</p>}
      
      <button
        onClick={handleSubmit}
        disabled={isButtonDisabled}
        className="w-full bg-accent hover:bg-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : (
          'Analyze My Resume'
        )}
      </button>
    </div>
  );
};

export default ResumeInput;
