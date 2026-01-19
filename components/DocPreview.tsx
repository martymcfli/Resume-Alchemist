import React from 'react';
import { ResumeData } from '../types';

interface DocPreviewProps {
  data: ResumeData | null;
}

const DocPreview: React.FC<DocPreviewProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-gray-100 rounded-xl border border-dashed border-gray-300 h-full flex items-center justify-center text-gray-400 flex-col gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p>Processed preview will appear here</p>
      </div>
    );
  }

  return (
    <div className="bg-white h-full flex flex-col rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
             <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                2. Preview & Verify
            </h2>
            <div className="flex gap-2">
                <button 
                    onClick={() => {
                       const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
                          JSON.stringify(data, null, 2)
                        )}`;
                        const link = document.createElement("a");
                        link.href = jsonString;
                        link.download = "resume_data.json";
                        link.click();
                    }}
                    className="text-xs font-medium text-gray-600 hover:text-indigo-600 px-3 py-1.5 rounded hover:bg-gray-100 transition-colors"
                >
                    Download JSON
                </button>
            </div>
        </div>
      
      <div className="overflow-y-auto flex-1 p-8 bg-gray-100">
        <div className="bg-white max-w-[21cm] mx-auto min-h-[29.7cm] shadow-lg p-[2.5cm] doc-font text-[11pt] leading-relaxed text-black origin-top transform scale-95 md:scale-100 transition-transform">
            {/* Header */}
            <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-2xl font-bold uppercase tracking-wide mb-2">{data.full_name || "{{FULL_NAME}}"}</h1>
                <div className="text-sm flex justify-center gap-4 flex-wrap text-gray-700">
                    <span>{data.email || "{{EMAIL}}"}</span>
                    <span>•</span>
                    <span>{data.phone || "{{PHONE}}"}</span>
                    <span>•</span>
                    <span>{data.linkedin || "{{LINKEDIN}}"}</span>
                </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 mb-2">Professional Summary</h3>
                 <p className="text-justify">{data.summary || "{{SUMMARY}}"}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 mb-2">Work Experience</h3>
                 <div className="space-y-4">
                    {data.work_experience.map((job, idx) => (
                        (job.company || job.title) ? (
                            <div key={idx}>
                                <div className="flex justify-between items-baseline font-bold">
                                    <span>{job.company}</span>
                                    <span className="text-right text-sm font-normal italic">{job.dates}</span>
                                </div>
                                <div className="italic mb-1">{job.title}</div>
                                <ul className="list-disc list-outside ml-4 space-y-1">
                                    {job.highlights.map((bullet, bIdx) => (
                                        bullet ? <li key={bIdx}>{bullet}</li> : null
                                    ))}
                                </ul>
                            </div>
                        ) : null
                    ))}
                 </div>
            </div>

             {/* Education */}
             <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 mb-2">Education</h3>
                 <div className="space-y-2">
                    {data.education && data.education.length > 0 ? (
                        data.education.map((edu, idx) => (
                            <div key={idx} className="flex justify-between">
                                <div>
                                    <span className="font-bold">{edu.school}</span>
                                    <span> - {edu.degree}</span>
                                </div>
                                <span>{edu.year}</span>
                            </div>
                        ))
                    ) : (
                        <p className="italic text-gray-400">Education details...</p>
                    )}
                 </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
                 <h3 className="text-sm font-bold uppercase tracking-wider border-b border-gray-300 mb-2">Skills</h3>
                 <p>{data.skills || "{{SKILLS_LIST}}"}</p>
            </div>

        </div>
      </div>
    </div>
  );
};

export default DocPreview;