export type Certification = { name: string; issuer: string; date: string; link: string; badge?: string; image?: { file: string; w: number; h: number } };
const li = "LinkedIn Learning";
export const certifications: Certification[] = [
  { name: "Ethics in the Age of Generative AI", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-ethics-genai.jpg", w: 1156, h: 710 } },
  { name: "AI Productivity Hacks to Reimagine Your Workday and Career", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-ai-productivity.jpg", w: 1152, h: 754 } },
  { name: "Everyday AI Concepts", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-everyday-ai.jpg", w: 1156, h: 728 } },
  { name: "Your Top AI Questions Answered: AI Literacy for Everyone", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-ai-literacy.jpg", w: 1158, h: 796 } },
  { name: "Learning Microsoft 365 Copilot for Work", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-m365-copilot.jpg", w: 1158, h: 796 } },
  { name: "Microsoft Copilot: The Art of Prompt Writing", issuer: li, date: "2026-07-25", link: "", image: { file: "certs/linkedin-copilot-prompt-writing.jpg", w: 1152, h: 796 } },
  { name: "Introduction to Virtual, Augmented and Mixed Reality", issuer: "FutureLearn (Lancaster University & Institute of Coding)", date: "2025-05-01", link: "", image: { file: "certs/futurelearn-xr.png", w: 416, h: 590 } }, // TODO: confirm exact date
  { name: "What Is Generative AI?", issuer: li, date: "2025-02-25", link: "", image: { file: "certs/linkedin-generative-ai.png", w: 736, h: 569 } },
  { name: "Cyber Resilience: Understanding the Evolving Landscapes of Data Leaks", issuer: "DICT", date: "2024-02-27", link: "", image: { file: "certs/dict-cyber-resilience.jpg", w: 740, h: 565 } },
  { name: "AI Ethics and Governance", issuer: "USAID Asia Open RAN Academy", date: "2024-03-02", link: "", image: { file: "certs/usaid-ai-ethics.jpg", w: 749, h: 421 } },
  { name: "AI Essentials: Unlocking the Power of Artificial Intelligence", issuer: "DICT Region IV-B", date: "2024-02-24", link: "", image: { file: "certs/dict-ai-essentials.jpg", w: 800, h: 566 } },
  { name: "AI and Machine Learning", issuer: "USAID Asia Open RAN Academy", date: "2024-02-24", link: "", image: { file: "certs/usaid-ai-ml.jpg", w: 749, h: 420 } },
];
