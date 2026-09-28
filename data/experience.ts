import type { Experience } from "./types";

export const experience: Experience[] = [
  {
    role: "AI Intern",
    label: "AI/ML Internship",
    organization: "Edunet Foundation",
    start: "June 2025",
    end: "August 2025",
    summary:
      "An AI/ML internship where I took a classification problem from raw census data to a working prediction app.",
    points: [
      "Designed and evaluated a Random Forest classification model in Python.",
      "Worked with large-scale census data: data preprocessing and exploratory analysis.",
      "Applied feature engineering to improve prediction accuracy.",
      "Built and tested a Streamlit application for real-time predictions.",
      "Collaborated using Git and followed structured software development practices.",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Machine Learning", "Streamlit", "Git"],
    context: "Internship programme supported by AICTE and IBM SkillsBuild.",
  },
];
