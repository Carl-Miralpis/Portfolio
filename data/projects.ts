type Img = { file: string; w: number; h: number };
export type Shot = { id: string; label: string; alt: string; desktop: Img; mobile?: Img }; // omit mobile for web-only projects
export type Project = {
  slug: string; // becomes the page URL: /projects/<slug>
  title: string; tagline: string; description: string; role: string; highlights: string[];
  tech: string[]; screenshots: Shot[]; github: string; featured: boolean; date: string; // YYYY-MM
};
export const projects: Project[] = [
  {
    slug: "altdock",
    title: "altdock",
    tagline: "A local, security-first account manager for Roblox alt accounts on Windows",
    description:
      "A Windows desktop tool for managing several Roblox alt accounts. Log in once, launch accounts together, keep them online, and get a Discord alert when one drops. Built with Python's standard library only, with a local web UI and a full command line.",
    role: "Creator & Developer",
    highlights: [
      "Security-first design: session cookies and passwords are encrypted with Windows DPAPI before they reach the database, and are scrubbed from every log.",
      "A supervisor loop relaunches clients that exit, detects disconnects from Roblox's own logs, and sends keep-alive input so idle clients are not kicked.",
      "Discord alerts for expired sessions, stopped accounts and internet outages, plus window tiling and global hotkeys.",
      "Zero runtime dependencies, a locked-down loopback UI server, and a test suite that enforces the security rules. CI runs on Windows and Linux.",
    ],
    tech: ["Python", "SQLite", "Windows DPAPI", "JavaScript", "HTML/CSS", "pytest", "GitHub Actions"],
    screenshots: [
      { id: "accounts", label: "Accounts", alt: "altdock Accounts screen listing saved accounts with launch settings for place, server and keep-alive",
        desktop: { file: "altdock-accounts.jpg", w: 1600, h: 833 } },
      { id: "windows", label: "Windows", alt: "altdock Windows screen with tile, cascade and minimize actions, tile preview and global hotkeys",
        desktop: { file: "altdock-windows.jpg", w: 1600, h: 833 } },
      { id: "performance", label: "Performance", alt: "altdock Performance screen with FPS cap, simpler graphics and Roblox build options",
        desktop: { file: "altdock-performance.jpg", w: 1600, h: 833 } },
      { id: "discord", label: "Discord alerts", alt: "altdock Discord alerts screen with webhook settings and alert toggles",
        desktop: { file: "altdock-discord.jpg", w: 1600, h: 833 } },
      { id: "activity", label: "Activity", alt: "altdock Activity screen showing a filterable log of accounts launching and stopping",
        desktop: { file: "altdock-activity.jpg", w: 1600, h: 833 } },
    ],
    github: "https://github.com/Carl-Miralpis/altdock",
    featured: true,
    date: "2026-12", // only used for sorting; not shown
  },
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
