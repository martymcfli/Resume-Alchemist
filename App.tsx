import React, { useState } from 'react';
import ResumeInput from './components/ResumeInput';
import DocPreview from './components/DocPreview';
import { ResumeData, ProcessingStatus } from './types';
import { parseResumeWithGemini } from './services/gemini';
import { cleanUnusedPlaceholders, generateTemplatePreview } from './utils/resumeFormatter';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>({ step: 'idle' });
  const [debugLog, setDebugLog] = useState<string>('');

  const handleProcessResume = async (rawText: string) => {
    setStatus({ step: 'processing' });
    setDebugLog('');
    
    try {
      // 1. Extract with Gemini
      const rawData = await parseResumeWithGemini(rawText);
      
      // 2. Clean and Format (Rule of 4 Jobs, Rule of 3 Bullets)
      const cleanData = cleanUnusedPlaceholders(rawData);
      
      // 3. Generate Map Log (For transparency on how it maps to placeholders)
      const mappingLog = generateTemplatePreview(cleanData);
      setDebugLog(mappingLog);

      setResumeData(cleanData);
      setStatus({ step: 'complete' });
    } catch (error: any) {
      console.error(error);
      setStatus({ step: 'error', message: error.message || 'Failed to process resume' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col h-screen overflow-hidden">
      {/* Navbar */}
      <header className="bg-slate-900 text-white flex-none">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                    <span className="font-serif font-bold text-lg">R</span>
                </div>
                <h1 className="text-xl font-bold tracking-tight">Resume Alchemist</h1>
            </div>
            <div className="text-sm text-gray-400">
                Powered by Gemini 2.5 Flash
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        
        {/* Left Column: Input */}
        <div className="lg:col-span-4 h-full flex flex-col gap-6 overflow-y-auto pb-10">
          <ResumeInput onProcess={handleProcessResume} status={status} />
          
          {/* Debug/Log Area */}
          {resumeData && (
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Placeholder Mapping Log</h3>
                <pre className="text-[10px] text-gray-600 font-mono bg-gray-50 p-2 rounded border border-gray-100 overflow-x-auto whitespace-pre-wrap max-h-48 overflow-y-auto">
                    {debugLog}
                </pre>
             </div>
          )}

          {status.step === 'error' && (
             <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-red-700">
                            {status.message}
                        </p>
                    </div>
                </div>
            </div>
          )}
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-8 h-full overflow-hidden">
          <DocPreview data={resumeData} />
        </div>
      </main>
    </div>
  );
};

export default App;