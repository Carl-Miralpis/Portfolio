type Img = { file: string; w: number; h: number };
export type Shot = { id: string; label: string; alt: string; desktop: Img; mobile?: Img }; // omit mobile for web-only projects
export type Project = {
  slug: string; // becomes the page URL: /projects/<slug>
  title: string; tagline: string; description: string; role: string; highlights: string[];
  tech: string[]; screenshots: Shot[]; github: string; featured: boolean; date: string; // YYYY-MM
};
export const projects: Project[] = [
  {
    slug: "scantsek",
    title: "ScanTsek",
    tagline: "AI-powered exam grading and analytics dashboard",
    description:
      "A responsive React platform that automates exam grading by connecting smartphone cameras with computer vision models, then turns results into class analytics teachers can act on.",
    role: "Project Founder & Lead Developer",
    highlights: [
      "Multi-page dashboard (Home, Classes, Analytics, Settings) that organizes student performance data.",
      "OpenCV.js and Firebase integration for interactive visualization, pass-rate metrics and live dashboard updates.",
      "AI-generated predictive insights refined into readable UI alerts, including \"Priority Support\" flags for teacher intervention.",
    ],
    tech: ["React", "OpenCV.js", "Firebase", "Material-UI", "PWA", "JavaScript"],
    screenshots: [
      { id: "home", label: "Home", alt: "ScanTsek home dashboard with class, exam and student totals and quick actions",
        desktop: { file: "scantsek-home-desktop.png", w: 1150, h: 545 }, mobile: { file: "scantsek-home-mobile.jpg", w: 369, h: 820 } },
      { id: "classes", label: "Classes", alt: "ScanTsek My Classes page listing three Grade 8 sections",
        desktop: { file: "scantsek-classes-desktop.png", w: 1149, h: 544 }, mobile: { file: "scantsek-classes-mobile.jpg", w: 369, h: 820 } },
      { id: "students", label: "Students", alt: "ScanTsek student list with machine-learning Priority Support flags",
        desktop: { file: "scantsek-students-desktop.png", w: 1151, h: 546 }, mobile: { file: "scantsek-students-mobile.jpg", w: 369, h: 820 } },
    ],
    github: "https://github.com/Carl-Miralpis/ScanTsek",
    featured: true,
    date: "2026-01", // only used for sorting; not shown
  },
];
