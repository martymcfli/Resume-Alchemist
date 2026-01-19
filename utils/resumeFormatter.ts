import { ResumeData, Job } from "../types";

const MAX_JOBS = 4;
const BULLETS_PER_JOB = 3;

export const cleanUnusedPlaceholders = (data: ResumeData): ResumeData => {
  // Deep copy to avoid mutating original state directly if used elsewhere
  const cleanData: ResumeData = JSON.parse(JSON.stringify(data));

  // 1. Enforce Rule of 4 Jobs
  // If fewer than 4, pad with empty jobs.
  // If more than 4, slice to 4.
  const currentJobs = cleanData.work_experience || [];
  
  const paddedJobs: Job[] = [];
  
  for (let i = 0; i < MAX_JOBS; i++) {
    if (i < currentJobs.length) {
      // Job exists, process its bullets
      const job = currentJobs[i];
      const highlights = job.highlights || [];
      const paddedHighlights: string[] = [];
      
      // Enforce Rule of 3 Bullets per Job
      for (let j = 0; j < BULLETS_PER_JOB; j++) {
        if (j < highlights.length) {
          paddedHighlights.push(highlights[j]);
        } else {
          paddedHighlights.push(""); // Pad with empty string
        }
      }
      
      // Truncate if > 3 (though loop handles 0-2)
      // If original had more than 3, we take only first 3
      const finalHighlights = paddedHighlights.slice(0, BULLETS_PER_JOB);
      
      paddedJobs.push({
        ...job,
        highlights: finalHighlights
      });
    } else {
      // Job slot is empty, fill with placeholders
      paddedJobs.push({
        company: "",
        title: "",
        dates: "",
        highlights: ["", "", ""]
      });
    }
  }

  cleanData.work_experience = paddedJobs;

  // Ensure other fields are strings (Gemini usually handles this, but safety first)
  cleanData.full_name = cleanData.full_name || "";
  cleanData.email = cleanData.email || "";
  cleanData.phone = cleanData.phone || "";
  cleanData.linkedin = cleanData.linkedin || "";
  cleanData.summary = cleanData.summary || "";
  cleanData.skills = cleanData.skills || "";
  cleanData.education = cleanData.education || [];

  return cleanData;
};

export const generateTemplatePreview = (data: ResumeData): string => {
    // This function generates the logical structure of how the data maps to the template keys
    // Useful for debugging or showing the user what will be replaced
    let output = `HEADER MAPPING:\n`;
    output += `{{FULL_NAME}} -> ${data.full_name}\n`;
    output += `{{EMAIL}} -> ${data.email}\n`;
    output += `{{PHONE}} -> ${data.phone}\n`;
    output += `{{LINKEDIN}} -> ${data.linkedin}\n`;
    output += `{{SUMMARY}} -> ${data.summary}\n\n`;

    data.work_experience.forEach((job, index) => {
        output += `JOB_${index} MAPPING:\n`;
        output += `{{JOB_${index}_TITLE}} -> ${job.title}\n`;
        output += `{{JOB_${index}_COMPANY}} -> ${job.company}\n`;
        output += `{{JOB_${index}_DATES}} -> ${job.dates}\n`;
        job.highlights.forEach((bullet, bIndex) => {
            output += `{{JOB_${index}_B${bIndex + 1}}} -> ${bullet}\n`;
        });
        output += `\n`;
    });

    return output;
}