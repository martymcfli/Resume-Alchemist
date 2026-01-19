import React from 'react';
import { ProcessingStatus } from '../types';

interface ResumeInputProps {
  onProcess: (text: string) => void;
  status: ProcessingStatus;
}

const ResumeInput: React.FC<ResumeInputProps> = ({ onProcess, status }) => {
  const [text, setText] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onProcess(text);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-full flex flex-col">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        1. Input Raw Text
      </h2>
      <p className="text-gray-500 mb-4 text-sm">
        Paste your raw resume text, LinkedIn profile export, or rough notes below. 
        Gemini will structure it automatically.
      </p>
      
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <textarea
          className="flex-1 w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-mono text-sm"
          placeholder="Paste raw text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={status.step === 'processing'}
        />
        
        <button
          type="submit"
          disabled={!text.trim() || status.step === 'processing'}
          className={`mt-4 w-full py-3 px-4 rounded-lg text-white font-semibold transition-all flex justify-center items-center gap-2
            ${!text.trim() || status.step === 'processing' 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl'
            }`}
        >
          {status.step === 'processing' ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing with Gemini...
            </>
          ) : (
            <>
              <span>Generate Resume Data</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ResumeInput;